// Utility to calculate JSON size in bytes
const getByteSize = (obj) => {
    return new Blob([JSON.stringify(obj)]).size;
};

// UI Update Helpers
const updateMetrics = (type, scenario, reqCount, time, size) => {
    document.getElementById(`req-${type}-${scenario}`).innerText = reqCount;
    document.getElementById(`time-${type}-${scenario}`).innerText = `${time}ms`;
    document.getElementById(`size-${type}-${scenario}`).innerText = `${size} bytes`;
};

const updateLog = (type, scenario, message) => {
    const logEl = document.getElementById(`log-${type}-${scenario}`);
    logEl.innerHTML += `<div>▸ ${message}</div>`;
    logEl.scrollTop = logEl.scrollHeight;
};

const updateData = (type, scenario, data) => {
    document.getElementById(`data-${type}-${scenario}`).innerText = JSON.stringify(data, null, 2);
};

const clearLog = (type, scenario) => {
    document.getElementById(`log-${type}-${scenario}`).innerHTML = '';
    document.getElementById(`data-${type}-${scenario}`).innerText = 'Loading...';
};

// --- SCENARIO 1: Over-fetching ---

// 1. REST implementation
document.getElementById('btn-rest-1').addEventListener('click', async () => {
    clearLog('rest', 1);
    const startTime = performance.now();

    updateLog('rest', 1, 'GET /rest/users');
    const response = await fetch('/rest/users');
    const data = await response.json();

    const endTime = performance.now();
    const size = getByteSize(data);

    // In REST we got the whole user object including email and age, 
    // even though the UI only required name.

    updateMetrics('rest', 1, 1, Math.round(endTime - startTime), size);
    updateData('rest', 1, data);
    updateLog('rest', 1, `<span style="color:#ff7b72">Notice: Downloaded emails and ages unnecessarily (Over-fetching)</span>`);
});

// 2. GraphQL implementation
document.getElementById('btn-graphql-1').addEventListener('click', async () => {
    clearLog('graphql', 1);
    const startTime = performance.now();

    const query = `
        query {
            users {
                name
            }
        }
    `;
    updateLog('graphql', 1, 'POST /graphql (query: users { name })');

    const response = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
    });
    const result = await response.json();
    const data = result.data.users;

    const endTime = performance.now();
    const size = getByteSize(result);

    updateMetrics('graphql', 1, 1, Math.round(endTime - startTime), size);
    updateData('graphql', 1, data);
    updateLog('graphql', 1, `<span style="color:#3fb950">Success: Only requested fields were returned.</span>`);
});


// --- SCENARIO 2: Under-fetching (N+1 Problem) ---

// 1. REST implementation
document.getElementById('btn-rest-2').addEventListener('click', async () => {
    clearLog('rest', 2);
    let totalSize = 0;
    let reqCount = 0;
    const startTime = performance.now();

    // Step 1: Get the user
    updateLog('rest', 2, 'GET /rest/users/1');
    const userRes = await fetch('/rest/users/1');
    const user = await userRes.json();
    totalSize += getByteSize(user);
    reqCount++;

    // Step 2: Get user's posts
    updateLog('rest', 2, 'GET /rest/users/1/posts');
    const postsRes = await fetch('/rest/users/1/posts');
    const posts = await postsRes.json();
    totalSize += getByteSize(posts);
    reqCount++;

    // Step 3: Get comments for EACH post (N+1 scenario)
    user.posts = posts;
    for (let post of user.posts) {
        updateLog('rest', 2, `GET /rest/posts/${post.id}/comments`);
        const commentsRes = await fetch(`/rest/posts/${post.id}/comments`);
        const comments = await commentsRes.json();
        totalSize += getByteSize(comments);
        reqCount++;
        post.comments = comments;
    }

    const endTime = performance.now();

    updateMetrics('rest', 2, reqCount, Math.round(endTime - startTime), totalSize);
    updateData('rest', 2, user);
    updateLog('rest', 2, `<span style="color:#ff7b72">Notice: Required ${reqCount} sequential network trips (N+1 Problem)</span>`);
});

// 2. GraphQL implementation
document.getElementById('btn-graphql-2').addEventListener('click', async () => {
    clearLog('graphql', 2);
    const startTime = performance.now();

    const query = `
        query {
            user(id: "1") {
                id
                name
                posts {
                    id
                    title
                    comments {
                        id
                        text
                    }
                }
            }
        }
    `;
    updateLog('graphql', 2, 'POST /graphql (deep nested query)');

    const response = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
    });
    const result = await response.json();
    const data = result.data.user;

    const endTime = performance.now();
    const size = getByteSize(result);

    updateMetrics('graphql', 2, 1, Math.round(endTime - startTime), size);
    updateData('graphql', 2, data);
    updateLog('graphql', 2, `<span style="color:#3fb950">Success: Deeply nested data retrieved in 1 request.</span>`);
});

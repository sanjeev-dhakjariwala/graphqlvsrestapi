// mock database
const users = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', age: 28 },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', age: 34 },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', age: 22 }
];

const posts = [
  { id: '101', title: 'Why GraphQL is awesome', content: 'GraphQL solves many problems.', authorId: '1' },
  { id: '102', title: 'REST API best practices', content: 'Use standard methods correctly.', authorId: '2' },
  { id: '103', title: 'Learning Node.js', content: 'Node is great for backend.', authorId: '1' }
];

const comments = [
  { id: '1001', text: 'Great article!', postId: '101', commenterId: '2' },
  { id: '1002', text: 'I agree, GraphQL is very flexible.', postId: '101', commenterId: '3' },
  { id: '1003', text: 'Good points on REST.', postId: '102', commenterId: '1' },
  { id: '1004', text: 'This helped me a lot.', postId: '103', commenterId: '3' }
];

// Helper functions (mocking DB calls)
const getUsers = () => users;
const getUserById = (id) => users.find(u => u.id === id);

const getPosts = () => posts;
const getPostById = (id) => posts.find(p => p.id === id);
const getPostsByAuthorId = (authorId) => posts.filter(p => p.authorId === authorId);

const getComments = () => comments;
const getCommentsByPostId = (postId) => comments.filter(c => c.postId === postId);

module.exports = {
  users,
  posts,
  comments,
  getUsers,
  getUserById,
  getPosts,
  getPostById,
  getPostsByAuthorId,
  getComments,
  getCommentsByPostId
};

const { buildSchema } = require('graphql');
const data = require('./data');

// Define the GraphQL schema using SDL
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
    posts: [Post]
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User
    comments: [Comment]
  }

  type Comment {
    id: ID!
    text: String!
    post: Post
    commenter: User
  }

  type Query {
    users: [User]
    user(id: ID!): User
    posts: [Post]
    post(id: ID!): Post
  }
`);

// The root provides a resolver function for each API endpoint
const rootValue = {
    users: () => {
        return data.getUsers().map(user => ({
            ...user,
            posts: () => data.getPostsByAuthorId(user.id)
        }));
    },
    user: ({ id }) => {
        const user = data.getUserById(id);
        if (!user) return null;
        return {
            ...user,
            posts: () => data.getPostsByAuthorId(user.id).map(post => ({
                ...post,
                comments: () => data.getCommentsByPostId(post.id).map(comment => ({
                    ...comment,
                    commenter: () => data.getUserById(comment.commenterId)
                })),
                author: () => data.getUserById(post.authorId)
            }))
        };
    },
    posts: () => {
        return data.getPosts().map(post => ({
            ...post,
            author: () => data.getUserById(post.authorId),
            comments: () => data.getCommentsByPostId(post.id).map(comment => ({
                ...comment,
                commenter: () => data.getUserById(comment.commenterId)
            }))
        }));
    },
    post: ({ id }) => {
        const post = data.getPostById(id);
        if (!post) return null;
        return {
            ...post,
            author: () => data.getUserById(post.authorId),
            comments: () => data.getCommentsByPostId(post.id).map(comment => ({
                ...comment,
                commenter: () => data.getUserById(comment.commenterId)
            }))
        };
    }
};

module.exports = { schema, rootValue };

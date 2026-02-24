const express = require('express');
const data = require('./data');

const router = express.Router();

// Get all users (Over-fetching scenario: returns all details like email and age even if we only want names)
router.get('/users', (req, res) => {
    res.json(data.getUsers());
});

// Get user by id
router.get('/users/:id', (req, res) => {
    const user = data.getUserById(req.params.id);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Get posts for a specific user (required for REST under-fetching waterfall)
router.get('/users/:id/posts', (req, res) => {
    const userPosts = data.getPostsByAuthorId(req.params.id);
    res.json(userPosts);
});

// Get comments for a specific post
router.get('/posts/:id/comments', (req, res) => {
    const postComments = data.getCommentsByPostId(req.params.id);
    res.json(postComments);
});

module.exports = router;

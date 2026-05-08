const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { getBlogsAPI, createBlog } = require('../controllers/blogController');

// Sab blogs dekhne ke liye (Public)
router.get('/', getBlogsAPI);

// Naya blog banane ke liye (Protected - JWT zaroori hai)
router.post('/create', auth, createBlog);

module.exports = router;
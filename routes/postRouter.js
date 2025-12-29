const PostController = require('../controllers/postController');
const express = require('express');

const router = express.Router();

// Register handlers for '/'
router.route('/').post(PostController.createPost);
// router.route('/:id').get(PostController.getPostById);

module.exports = router;
const userController = require('../controllers/userController');
const express = require('express');

const router = express.Router();

// Register handlers for '/'
router.route('/').post(userController.createUser)

module.exports = router;
const express = require('express');
const router = express.Router();
const uploadMiddleware = require('../middleware/upload');
const uploadController = require('../controllers/upload');
const { auth } = require('../middleware/auth');

// Upload a single image
router.post('/', auth, uploadMiddleware.single('image'), uploadController.uploadSingle);

module.exports = router;

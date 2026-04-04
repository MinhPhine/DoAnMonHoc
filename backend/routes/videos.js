const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videos');
const { auth } = require('../middleware/auth');

// Lấy tất cả videos (published)
router.get('/', videoController.getAll);

// Lấy video theo slug
router.get('/:slug', videoController.getBySlug);

// Tạo video (admin)
router.post('/', auth, videoController.create);


module.exports = router;

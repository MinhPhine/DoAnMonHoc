const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviews');
const { auth } = require('../middleware/auth');

// Lấy reviews theo productId
router.get('/product/:productId', reviewController.getByProduct);

// Lấy tất cả reviews (cho review-detail page)
router.get('/', reviewController.getAll);

// Tạo review mới
router.post('/', auth, reviewController.create);


module.exports = router;

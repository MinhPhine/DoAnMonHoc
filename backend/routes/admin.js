const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin');
const { auth, checkRole } = require('../middleware/auth');

// ============ THỐNG KÊ TỔNG QUAN ============
router.get('/stats', auth, checkRole(['admin']), adminController.getStats);

// ============ QUẢN LÝ NGƯỜI DÙNG ============
router.get('/users', auth, checkRole(['admin']), adminController.getUsers);
router.put('/users/:id/role', auth, checkRole(['admin']), adminController.updateUserRole);
router.delete('/users/:id', auth, checkRole(['admin']), adminController.deleteUser);

// ============ QUẢN LÝ ĐƠN HÀNG ============
router.get('/orders', auth, checkRole(['admin']), adminController.getOrders);
router.put('/orders/:id/status', auth, checkRole(['admin']), adminController.updateOrderStatus);

// ============ QUẢN LÝ SẢN PHẨM ============
router.get('/products', auth, checkRole(['admin']), adminController.getProducts);
router.delete('/products/:id', auth, checkRole(['admin']), adminController.deleteProduct);

// ============ QUẢN LÝ BÀI VIẾT ============
router.get('/articles', auth, checkRole(['admin']), adminController.getArticles);
router.delete('/articles/:id', auth, checkRole(['admin']), adminController.deleteArticle);
router.put('/articles/:id/status', auth, checkRole(['admin']), adminController.updateArticleStatus);

// ============ QUẢN LÝ BÌNH LUẬN ============
router.get('/comments', auth, checkRole(['admin']), adminController.getComments);
router.delete('/comments/:id', auth, checkRole(['admin']), adminController.deleteComment);

// ============ QUẢN LÝ ĐÁNH GIÁ ============
router.get('/reviews', auth, checkRole(['admin']), adminController.getReviews);
router.delete('/reviews/:id', auth, checkRole(['admin']), adminController.deleteReview);

// ============ QUẢN LÝ VIDEO ============
router.get('/videos', auth, checkRole(['admin']), adminController.getVideos);
router.delete('/videos/:id', auth, checkRole(['admin']), adminController.deleteVideo);

// ============ SYSTEM LOGS ============
router.get('/system-logs', auth, checkRole(['admin']), adminController.getSystemLogs);


module.exports = router;

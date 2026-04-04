const express = require('express');
const router = express.Router();
const { auth, checkRole } = require('../middleware/auth');
const productController = require('../controllers/products');

// Get all products
router.get('/', productController.getAll);

// Get featured products
router.get('/featured', productController.getFeatured);

// Get product by slug
router.get('/:slug', productController.getBySlug);

// Create product (Admin and Creator only)
router.post('/', auth, checkRole(['admin', 'creator']), productController.create);

module.exports = router;

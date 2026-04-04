const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categories');
const { auth, checkRole } = require('../middleware/auth');

// Get all categories
router.get('/', categoryController.getAll);

// Create category (Admin only)
router.post('/', auth, checkRole(['admin']), categoryController.create);

// Update category (Admin only)
router.put('/:id', auth, checkRole(['admin']), categoryController.update);

// Delete category (Admin only)
router.delete('/:id', auth, checkRole(['admin']), categoryController.delete);


module.exports = router;

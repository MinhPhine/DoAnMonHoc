const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articles');
const { auth, checkRole } = require('../middleware/auth');

router.get('/', articleController.getAll);
router.get('/:slug', articleController.getBySlug);

// Create article (Admin and Creator only)
router.post('/', auth, checkRole(['admin', 'creator']), articleController.create);

router.put('/:id', auth, articleController.update);
router.delete('/:id', auth, articleController.remove);

module.exports = router;

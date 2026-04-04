const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comments');
const { auth } = require('../middleware/auth');

router.get('/:articleId', commentController.getByArticle);
router.post('/', auth, commentController.create);
router.delete('/:id', auth, commentController.delete);


module.exports = router;

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/carts');
const { auth } = require('../middleware/auth');

router.get('/', auth, cartController.getCart);
router.post('/', auth, cartController.updateCart);


module.exports = router;

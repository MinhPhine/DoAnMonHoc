const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orders');
const { auth } = require('../middleware/auth');

router.get('/', auth, orderController.getOrders);
router.post('/', auth, orderController.createOrder);
router.put('/:id', auth, orderController.updateOrder);


module.exports = router;

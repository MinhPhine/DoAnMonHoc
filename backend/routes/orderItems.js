const express = require('express');
const router = express.Router();
const orderItemController = require('../controllers/orderItems');
const { auth } = require('../middleware/auth');

router.get('/:orderId', auth, orderItemController.getByOrder);
router.post('/', auth, orderItemController.create);


module.exports = router;

const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addresses');
const { auth } = require('../middleware/auth');

router.get('/', auth, addressController.getAddresses);
router.post('/', auth, addressController.create);
router.delete('/:id', auth, addressController.delete);


module.exports = router;

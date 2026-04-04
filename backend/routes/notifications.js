const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notifications');
const { auth } = require('../middleware/auth');

router.get('/', auth, notificationController.getNotifications);
router.put('/read-all', auth, notificationController.readAll);
router.put('/:id/read', auth, notificationController.readOne);


module.exports = router;

const express = require('express');
const router = express.Router();
const systemLogController = require('../controllers/systemLogs');
const { auth, checkRole } = require('../middleware/auth');

router.get('/', auth, checkRole(['admin']), systemLogController.getLogs);
router.post('/', systemLogController.createLog);


module.exports = router;

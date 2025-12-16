const express = require('express');
const { getAlerts } = require('../controllers/alertController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.get('/', protect, authorize('counselor', 'admin'), getAlerts);

module.exports = router;

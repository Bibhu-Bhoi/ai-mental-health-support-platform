const express = require('express');
const router = express.Router();
const alertsController = require('../controllers/alerts.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

router.get('/', authMiddleware, roleMiddleware(['counselor', 'admin']), alertsController.listAlerts);
router.patch('/:id', authMiddleware, roleMiddleware(['counselor', 'admin']), alertsController.updateAlertStatus);

module.exports = router;

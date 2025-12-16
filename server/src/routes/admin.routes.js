const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

router.get('/stats', authMiddleware, roleMiddleware(['admin']), adminController.getStats);
router.get('/users', authMiddleware, roleMiddleware(['admin']), adminController.getUsers);
router.get('/content', authMiddleware, roleMiddleware(['admin']), adminController.getContent);

module.exports = router;

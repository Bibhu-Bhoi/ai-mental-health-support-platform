const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

router.get('/me', authMiddleware, userController.getMe);
router.get('/', authMiddleware, roleMiddleware(['admin']), userController.listUsers);

module.exports = router;

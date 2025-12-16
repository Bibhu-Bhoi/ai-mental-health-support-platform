const express = require('express');
const { sendMessage, getChatHistory } = require('../controllers/chatController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.route('/')
    .post(protect, sendMessage)
    .get(protect, getChatHistory);

module.exports = router;

const express = require('express');
const { getMoodHistory, logMood } = require('../controllers/moodController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.get('/', protect, getMoodHistory);
router.post('/', protect, logMood);

module.exports = router;

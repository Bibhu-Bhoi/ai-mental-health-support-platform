const express = require('express');
const { createEntry, getEntries } = require('../controllers/journalController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.post('/', protect, createEntry);
router.get('/', protect, getEntries);

module.exports = router;

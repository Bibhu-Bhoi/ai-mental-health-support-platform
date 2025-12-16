const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journal.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

router.get('/', authMiddleware, journalController.getEntries);
router.post('/', authMiddleware, journalController.createEntry);
router.put('/:id', authMiddleware, journalController.updateEntry);
router.delete('/:id', authMiddleware, journalController.deleteEntry);

module.exports = router;

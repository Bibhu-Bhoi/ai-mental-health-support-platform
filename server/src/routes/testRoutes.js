const express = require('express');
const { saveTestResult, getTestResults, getTestResultsCSV } = require('../controllers/testController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.post('/', protect, saveTestResult);
router.get('/', protect, getTestResults);
router.get('/export/csv', protect, authorize('admin', 'counselor'), getTestResultsCSV);

module.exports = router;

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const chatRoutes = require('./chat.routes');
const journalRoutes = require('./journal.routes');
const moodRoutes = require('./mood.routes');
const testsRoutes = require('./tests.routes');
const alertsRoutes = require('./alerts.routes');
const adminRoutes = require('./admin.routes');
const analyticsRoutes = require('./analytics.routes');
const aiRoutes = require('./ai.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/chat', chatRoutes);
router.use('/journal', journalRoutes);
router.use('/mood', moodRoutes);
router.use('/tests', testsRoutes);
router.use('/alerts', alertsRoutes);
router.use('/admin', adminRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/ai', aiRoutes);

module.exports = router;

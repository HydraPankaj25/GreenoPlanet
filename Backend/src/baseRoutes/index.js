const { Router } = require('express');

const authRouter         = require('../controllers/auth/router');
const userRouter         = require('../controllers/user/router');
const treeRouter         = require('../controllers/tree/router');
const taskRouter         = require('../controllers/task/router');
const donationRouter     = require('../controllers/donation/router');
const campaignRouter     = require('../controllers/campaign/router');
const notificationRouter = require('../controllers/notification/router');
const feedbackRouter     = require('../controllers/feedback/router');
const cmsRouter          = require('../controllers/cms/router');
const analyticsRouter    = require('../controllers/analytics/router');
const dashboardRouter    = require('../controllers/dashboard/router');

const router = Router();

router.use('/auth',          authRouter);
router.use('/users',         userRouter);
router.use('/trees',         treeRouter);
router.use('/tasks',         taskRouter);
router.use('/donations',     donationRouter);
router.use('/campaigns',     campaignRouter);
router.use('/notifications', notificationRouter);
router.use('/feedback',      feedbackRouter);
router.use('/cms',           cmsRouter);
router.use('/analytics',     analyticsRouter);
router.use('/dashboards',    dashboardRouter);

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

module.exports = router;

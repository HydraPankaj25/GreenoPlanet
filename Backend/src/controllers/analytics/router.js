const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdminOrStaff } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate, isAdminOrStaff);

router.get('/overview',   ctrl.overview);       // GET /api/analytics/overview
router.get('/trees',      ctrl.treeStats);      // GET /api/analytics/trees
router.get('/volunteers', ctrl.volunteerStats); // GET /api/analytics/volunteers?page=&limit=

module.exports = router;

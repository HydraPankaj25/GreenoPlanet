const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isRole, isAdminOrStaff } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.get('/donor', isRole('donor'), ctrl.getDonorDashboard);
router.get('/volunteer', isRole('volunteer'), ctrl.getVolunteerDashboard);
router.get('/admin', isAdminOrStaff, ctrl.getAdminDashboard);

module.exports = router;

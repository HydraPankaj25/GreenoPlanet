const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff, authorize } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.get('/',               isAdminOrStaff,   ctrl.getAll);      // GET  /api/trees?status=&campaignId=&search=&page=&limit=
router.get('/my',             authorize('volunteer', 'donor'), ctrl.getMy); // GET  /api/trees/my
router.get('/:id',                              ctrl.getById);     // GET  /api/trees/:id
router.post('/',              isAdminOrStaff,   ctrl.create);      // POST /api/trees
router.put('/:id',            isAdminOrStaff,   ctrl.update);      // PUT  /api/trees/:id
router.delete('/:id',         isAdmin,          ctrl.remove);      // DELETE /api/trees/:id

router.patch('/:id/status',   authorize('super_admin', 'staff', 'volunteer'), ctrl.updateStatus);

router.get('/:id/images',     ctrl.getImages);                     // GET  /api/trees/:id/images
router.post('/:id/images',    authorize('super_admin', 'staff', 'volunteer'), ctrl.uploadImage); // POST

router.get('/:id/logs',       ctrl.getGrowthLogs);                 // GET  /api/trees/:id/logs
router.post('/:id/logs',      authorize('super_admin', 'staff', 'volunteer'), ctrl.addGrowthLog); // POST

module.exports = router;

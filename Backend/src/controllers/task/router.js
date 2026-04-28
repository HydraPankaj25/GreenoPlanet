const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdminOrStaff, authorize } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.get('/',              isAdminOrStaff,                              ctrl.getAll);        // GET  /api/tasks?status=&priority=&volunteerId=&search=&page=&limit=
router.get('/my',            authorize('volunteer'),                       ctrl.getMy);         // GET  /api/tasks/my?page=&limit=
router.get('/:id',                                                         ctrl.getById);       // GET  /api/tasks/:id
router.post('/',             isAdminOrStaff,                              ctrl.create);        // POST /api/tasks
router.put('/:id',           isAdminOrStaff,                              ctrl.update);        // PUT  /api/tasks/:id
router.patch('/:id/status',  authorize('super_admin', 'staff', 'volunteer'), ctrl.updateStatus); // PATCH /api/tasks/:id/status
router.delete('/:id',        isAdminOrStaff,                              ctrl.remove);        // DELETE /api/tasks/:id

module.exports = router;

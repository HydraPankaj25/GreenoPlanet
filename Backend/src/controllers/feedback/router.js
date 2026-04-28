const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff, isDonor } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.post('/',      isDonor,        ctrl.submit);   // POST   /api/feedback
router.get('/',       isAdminOrStaff, ctrl.getAll);   // GET    /api/feedback?rating=&treeId=&search=&page=&limit=
router.get('/my',     isDonor,        ctrl.getMy);    // GET    /api/feedback/my?page=&limit=
router.get('/:id',                    ctrl.getById);  // GET    /api/feedback/:id
router.delete('/:id', isAdmin,        ctrl.remove);   // DELETE /api/feedback/:id

module.exports = router;

const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff } = require('../../middlewares/roleAuth');

const router = Router();

// Public read
router.get('/',    ctrl.getAll);     // GET /api/campaigns?status=&search=&page=&limit=
router.get('/:id', ctrl.getById);   // GET /api/campaigns/:id

// Protected writes
router.use(authenticate);
router.post('/',      isAdminOrStaff, ctrl.create);  // POST   /api/campaigns
router.put('/:id',    isAdminOrStaff, ctrl.update);  // PUT    /api/campaigns/:id
router.delete('/:id', isAdmin,        ctrl.remove);  // DELETE /api/campaigns/:id

module.exports = router;

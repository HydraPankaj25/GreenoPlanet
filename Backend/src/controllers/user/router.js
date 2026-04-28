const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.get('/',             isAdminOrStaff, ctrl.getAll);    // GET    /api/users?role=&search=&page=&limit=
router.get('/:id',                          ctrl.getById);   // GET    /api/users/:id
router.put('/:id',                          ctrl.update);    // PUT    /api/users/:id  (validation inside ctrl)
router.delete('/:id',       isAdmin,        ctrl.remove);    // DELETE /api/users/:id
router.patch('/:id/role',   isAdmin,        ctrl.changeRole);// PATCH  /api/users/:id/role (validation inside ctrl)

module.exports = router;

const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff, isDonor } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

router.post('/',     isDonor,        ctrl.create);   // POST   /api/donations
router.get('/',      isAdminOrStaff, ctrl.getAll);   // GET    /api/donations?status=&donorId=&search=&page=&limit=
router.get('/my',    isDonor,        ctrl.getMy);    // GET    /api/donations/my?page=&limit=
router.get('/:id',                   ctrl.getById);  // GET    /api/donations/:id
router.put('/:id',   isAdminOrStaff, ctrl.update);   // PUT    /api/donations/:id
router.delete('/:id', isAdmin,       ctrl.remove);   // DELETE /api/donations/:id

module.exports = router;

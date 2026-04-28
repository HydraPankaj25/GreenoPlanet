const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin, isAdminOrStaff } = require('../../middlewares/roleAuth');

const router = Router();
router.use(authenticate);

// Admin routes
router.post('/',             isAdminOrStaff,  ctrl.create);      // POST   /api/notifications  — send to user
router.get('/',              isAdminOrStaff,  ctrl.getAll);       // GET    /api/notifications?userId=&type=&isRead=&page=&limit=
router.delete('/:id/admin',  isAdmin,         ctrl.removeAdmin);  // DELETE /api/notifications/:id/admin

// User routes
router.get('/my',                             ctrl.getMy);        // GET    /api/notifications/my?page=&limit=
router.patch('/read-all',                     ctrl.markAllRead);  // PATCH  /api/notifications/read-all
router.patch('/:id/read',                     ctrl.markRead);     // PATCH  /api/notifications/:id/read
router.delete('/:id',                         ctrl.remove);       // DELETE /api/notifications/:id

module.exports = router;

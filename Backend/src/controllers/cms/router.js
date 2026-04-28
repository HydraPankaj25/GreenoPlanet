const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');
const { isAdmin } = require('../../middlewares/roleAuth');

const router = Router();

// Public
router.get('/',           ctrl.getAll);       // GET /api/cms
router.get('/:section',   ctrl.getBySection); // GET /api/cms/:section

// Protected
router.use(authenticate);
router.put('/:section', isAdmin, ctrl.update); // PUT /api/cms/:section

module.exports = router;

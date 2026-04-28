const { Router } = require('express');
const ctrl = require('./controller');
const { authenticate } = require('../../middlewares/auth');

const router = Router();

// POST /api/auth/register
router.post('/register', ctrl.register);

// POST /api/auth/login
router.post('/login', ctrl.login);

// POST /api/auth/refresh
router.post('/refresh', ctrl.refresh);

// POST /api/auth/logout  [requires valid access token]
router.post('/logout', authenticate, ctrl.logout);

// GET  /api/auth/me  [requires valid access token]
router.get('/me', authenticate, ctrl.me);

module.exports = router;

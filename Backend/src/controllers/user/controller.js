const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { updateUserSchema, changeRoleSchema } = require('./validation');
const {
  sendSuccess, sendCreated, sendForbidden, sendBadRequest,
} = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/users — admin/staff: paginated list with role/search filters */
const getAll = async (req, res, next) => {
  try {
    const data = await svc.getAll(req.query);
    return sendSuccess(res, data, MSG.USERS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/users/:id — users can view own profile; admin/staff can view any */
const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (req.user.role === 'volunteer' || req.user.role === 'donor') {
      if (req.user.id !== id) return sendForbidden(res, MSG.FORBIDDEN);
    }
    const user = await svc.getById(id);
    return sendSuccess(res, user, MSG.USER_FETCHED);
  } catch (err) { next(err); }
};

/** PUT /api/users/:id — user updates own profile (or admin updates any) */
const update = [
  validate(updateUserSchema),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      if (req.user.role !== 'super_admin' && req.user.id !== id) {
        return sendForbidden(res, MSG.FORBIDDEN);
      }
      const user = await svc.update(id, req.body);
      return sendSuccess(res, user, MSG.USER_UPDATED);
    } catch (err) { next(err); }
  },
];

/** DELETE /api/users/:id — admin only */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.USER_DELETED);
  } catch (err) { next(err); }
};

/** PATCH /api/users/:id/role — admin only */
const changeRole = [
  validate(changeRoleSchema),
  async (req, res, next) => {
    try {
      const user = await svc.changeRole(req.params.id, req.body.role);
      return sendSuccess(res, user, MSG.USER_ROLE_UPDATED);
    } catch (err) { next(err); }
  },
];

module.exports = { getAll, getById, update, remove, changeRole };

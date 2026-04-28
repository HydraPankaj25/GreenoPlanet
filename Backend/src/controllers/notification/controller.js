const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { createNotificationSchema } = require('./validation');
const { sendSuccess, sendCreated } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** POST /api/notifications — admin: send notification to a user */
const create = [
  validate(createNotificationSchema),
  async (req, res, next) => {
    try {
      const notif = await svc.create(req.body);
      return sendCreated(res, notif, MSG.NOTIF_CREATED);
    } catch (err) { next(err); }
  },
];

/** GET /api/notifications — admin: all notifications paginated */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.NOTIF_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/notifications/my — authenticated user: own notifications */
const getMy = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getMy(req.user.id, req.query), MSG.NOTIF_FETCHED);
  } catch (err) { next(err); }
};

/** PATCH /api/notifications/:id/read — mark one as read */
const markRead = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.markRead(req.params.id, req.user.id), MSG.NOTIF_READ);
  } catch (err) { next(err); }
};

/** PATCH /api/notifications/read-all — mark all as read for current user */
const markAllRead = async (req, res, next) => {
  try {
    await svc.markAllRead(req.user.id);
    return sendSuccess(res, {}, MSG.NOTIF_ALL_READ);
  } catch (err) { next(err); }
};

/** DELETE /api/notifications/:id — user deletes own */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id, req.user.id);
    return sendSuccess(res, {}, MSG.NOTIF_DELETED);
  } catch (err) { next(err); }
};

/** DELETE /api/notifications/:id/admin — admin deletes any */
const removeAdmin = async (req, res, next) => {
  try {
    await svc.removeAdmin(req.params.id);
    return sendSuccess(res, {}, MSG.NOTIF_DELETED);
  } catch (err) { next(err); }
};

module.exports = { create, getAll, getMy, markRead, markAllRead, remove, removeAdmin };

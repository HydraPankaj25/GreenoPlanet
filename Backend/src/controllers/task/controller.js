const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { createTaskSchema, updateTaskSchema, updateStatusSchema } = require('./validation');
const { sendSuccess, sendCreated } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/tasks — admin/staff: paginated with filters */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.TASKS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/tasks/my — volunteer: own tasks paginated */
const getMy = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getMy(req.user.id, req.query), MSG.TASKS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/tasks/:id */
const getById = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getById(req.params.id), MSG.TASK_FETCHED);
  } catch (err) { next(err); }
};

/** POST /api/tasks — admin/staff */
const create = [
  validate(createTaskSchema),
  async (req, res, next) => {
    try {
      return sendCreated(res, await svc.create(req.body, req.user.id), MSG.TASK_CREATED);
    } catch (err) { next(err); }
  },
];

/** PUT /api/tasks/:id — admin/staff */
const update = [
  validate(updateTaskSchema),
  async (req, res, next) => {
    try {
      return sendSuccess(res, await svc.update(req.params.id, req.body), MSG.TASK_UPDATED);
    } catch (err) { next(err); }
  },
];

/** PATCH /api/tasks/:id/status */
const updateStatus = [
  validate(updateStatusSchema),
  async (req, res, next) => {
    try {
      const task = await svc.updateStatus(req.params.id, req.body.status, req.user.id, req.user.role);
      return sendSuccess(res, task, MSG.TASK_STATUS_UPDATED);
    } catch (err) { next(err); }
  },
];

/** DELETE /api/tasks/:id — admin/staff */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.TASK_DELETED);
  } catch (err) { next(err); }
};

module.exports = { getAll, getMy, getById, create, update, updateStatus, remove };

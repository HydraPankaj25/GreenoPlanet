const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { submitFeedbackSchema } = require('./validation');
const { sendSuccess, sendCreated } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** POST /api/feedback — donor submits feedback */
const submit = [
  validate(submitFeedbackSchema),
  async (req, res, next) => {
    try {
      const feedback = await svc.submit({ ...req.body, donorId: req.user.id });
      return sendCreated(res, feedback, MSG.FEEDBACK_SUBMITTED);
    } catch (err) { next(err); }
  },
];

/** GET /api/feedback — admin/staff: paginated with filters */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.FEEDBACK_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/feedback/my — donor: own paginated feedback */
const getMy = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getMy(req.user.id, req.query), MSG.FEEDBACK_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/feedback/:id */
const getById = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getById(req.params.id), MSG.FEEDBACK_FETCHED);
  } catch (err) { next(err); }
};

/** DELETE /api/feedback/:id — admin only */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.FEEDBACK_DELETED);
  } catch (err) { next(err); }
};

module.exports = { submit, getAll, getMy, getById, remove };

const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { createDonationSchema, updateDonationSchema } = require('./validation');
const {
  sendSuccess, sendCreated, sendForbidden,
} = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** POST /api/donations — donor creates donation */
const create = [
  validate(createDonationSchema),
  async (req, res, next) => {
    try {
      const donation = await svc.create({ ...req.body, donorId: req.user.id });
      return sendCreated(res, donation, MSG.DONATION_CREATED);
    } catch (err) { next(err); }
  },
];

/** GET /api/donations — admin/staff: paginated with status/donorId/search */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.DONATIONS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/donations/my — donor: own paginated history */
const getMy = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getMy(req.user.id, req.query), MSG.DONATIONS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/donations/:id */
const getById = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getById(req.params.id, req.user), MSG.DONATION_FETCHED);
  } catch (err) { next(err); }
};

/** PUT /api/donations/:id — admin/staff: update status / paymentRef */
const update = [
  validate(updateDonationSchema),
  async (req, res, next) => {
    try {
      const donation = await svc.update(req.params.id, req.body, req.user);
      return sendSuccess(res, donation, MSG.DONATION_UPDATED);
    } catch (err) { next(err); }
  },
];

/** DELETE /api/donations/:id — admin only */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.DONATION_DELETED);
  } catch (err) { next(err); }
};

module.exports = { create, getAll, getMy, getById, update, remove };

const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { createCampaignSchema, updateCampaignSchema } = require('./validation');
const { sendSuccess, sendCreated } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/campaigns — public: paginated with status/search */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.CAMPAIGNS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/campaigns/:id — public */
const getById = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getById(req.params.id), MSG.CAMPAIGN_FETCHED);
  } catch (err) { next(err); }
};

/** POST /api/campaigns — admin/staff */
const create = [
  validate(createCampaignSchema),
  async (req, res, next) => {
    try {
      return sendCreated(res, await svc.create(req.body), MSG.CAMPAIGN_CREATED);
    } catch (err) { next(err); }
  },
];

/** PUT /api/campaigns/:id — admin/staff */
const update = [
  validate(updateCampaignSchema),
  async (req, res, next) => {
    try {
      return sendSuccess(res, await svc.update(req.params.id, req.body), MSG.CAMPAIGN_UPDATED);
    } catch (err) { next(err); }
  },
];

/** DELETE /api/campaigns/:id — admin only */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.CAMPAIGN_DELETED);
  } catch (err) { next(err); }
};

module.exports = { getAll, getById, create, update, remove };

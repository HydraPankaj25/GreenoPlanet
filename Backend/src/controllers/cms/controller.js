const svc = require('./service');
const { validate } = require('../../middlewares/validate');
const { updateCmsSectionSchema } = require('./validation');
const { sendSuccess } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/cms — public: all sections */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(), MSG.CMS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/cms/:section — public: single section */
const getBySection = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getBySection(req.params.section), MSG.CMS_SECTION_FETCHED);
  } catch (err) { next(err); }
};

/** PUT /api/cms/:section — admin only */
const update = [
  validate(updateCmsSectionSchema),
  async (req, res, next) => {
    try {
      return sendSuccess(res, await svc.update(req.params.section, req.body), MSG.CMS_UPDATED);
    } catch (err) { next(err); }
  },
];

module.exports = { getAll, getBySection, update };

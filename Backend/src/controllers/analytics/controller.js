const svc = require('./service');
const { sendSuccess } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/analytics/overview */
const overview = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.overview(), MSG.ANALYTICS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/analytics/trees */
const treeStats = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.treeStats(), MSG.ANALYTICS_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/analytics/volunteers?page=1&limit=20 */
const volunteerStats = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.volunteerStats(req.query), MSG.ANALYTICS_FETCHED);
  } catch (err) { next(err); }
};

module.exports = { overview, treeStats, volunteerStats };

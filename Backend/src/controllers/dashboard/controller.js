const service = require('./service');

const getDonorDashboard = async (req, res, next) => {
  try {
    const data = await service.getDonorDashboard(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getVolunteerDashboard = async (req, res, next) => {
  try {
    const data = await service.getVolunteerDashboard(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getAdminDashboard = async (req, res, next) => {
  try {
    const data = await service.getAdminDashboard();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDonorDashboard,
  getVolunteerDashboard,
  getAdminDashboard
};

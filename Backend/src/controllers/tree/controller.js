const svc    = require('./service');
const upload = require('../../services/upload');
const { validate } = require('../../middlewares/validate');
const {
  createTreeSchema, updateTreeSchema, updateStatusSchema,
  addGrowthLogSchema, addImageSchema,
} = require('./validation');
const {
  sendSuccess, sendCreated, sendForbidden, sendBadRequest,
} = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

/** GET /api/trees — admin/staff: paginated list with filters */
const getAll = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getAll(req.query), MSG.TREES_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/trees/my — volunteer or donor sees own trees */
const getMy = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getMy(req.user), MSG.TREES_FETCHED);
  } catch (err) { next(err); }
};

/** GET /api/trees/:id */
const getById = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getById(req.params.id), MSG.TREE_FETCHED);
  } catch (err) { next(err); }
};

/** POST /api/trees — admin/staff */
const create = [
  validate(createTreeSchema),
  async (req, res, next) => {
    try {
      return sendCreated(res, await svc.create(req.body), MSG.TREE_CREATED);
    } catch (err) { next(err); }
  },
];

/** PUT /api/trees/:id — admin/staff */
const update = [
  validate(updateTreeSchema),
  async (req, res, next) => {
    try {
      return sendSuccess(res, await svc.update(req.params.id, req.body), MSG.TREE_UPDATED);
    } catch (err) { next(err); }
  },
];

/** DELETE /api/trees/:id — admin only */
const remove = async (req, res, next) => {
  try {
    await svc.remove(req.params.id);
    return sendSuccess(res, {}, MSG.TREE_DELETED);
  } catch (err) { next(err); }
};

/** PATCH /api/trees/:id/status */
const updateStatus = [
  validate(updateStatusSchema),
  async (req, res, next) => {
    try {
      const { status } = req.body;
      // Volunteers can only update their own assigned trees
      if (req.user.role === 'volunteer') {
        const tree = await svc.getById(req.params.id);
        if (tree.volunteerId !== req.user.id) return sendForbidden(res, MSG.FORBIDDEN);
      }
      return sendSuccess(res, await svc.updateStatus(req.params.id, status), MSG.TREE_STATUS_UPDATED);
    } catch (err) { next(err); }
  },
];

/** POST /api/trees/:id/images — multipart/form-data */
const uploadImage = [
  upload.single('image'),
  validate(addImageSchema),
  async (req, res, next) => {
    try {
      if (!req.file) return sendBadRequest(res, MSG.NO_FILE);
      const url   = `/uploads/${req.file.filename}`;
      const image = await svc.addImage(req.params.id, url, req.body.caption);
      return sendCreated(res, image, MSG.TREE_IMAGE_UPLOADED);
    } catch (err) { next(err); }
  },
];

/** GET /api/trees/:id/images */
const getImages = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getImages(req.params.id), MSG.TREE_IMAGES_FETCHED);
  } catch (err) { next(err); }
};

/** POST /api/trees/:id/logs */
const addGrowthLog = [
  validate(addGrowthLogSchema),
  async (req, res, next) => {
    try {
      const log = await svc.addGrowthLog(
        req.params.id,
        req.user.id,
        Number(req.body.heightCm),
        req.body.note,
      );
      return sendCreated(res, log, MSG.TREE_LOG_ADDED);
    } catch (err) { next(err); }
  },
];

/** GET /api/trees/:id/logs */
const getGrowthLogs = async (req, res, next) => {
  try {
    return sendSuccess(res, await svc.getGrowthLogs(req.params.id), MSG.TREE_LOGS_FETCHED);
  } catch (err) { next(err); }
};

module.exports = {
  getAll, getMy, getById, create, update, remove,
  updateStatus, uploadImage, getImages, addGrowthLog, getGrowthLogs,
};

/**
 * validate(schema) — Joi validation middleware factory.
 *
 * Usage in a router:
 *   const { validate } = require('../../middlewares/validate');
 *   const { createTreeSchema } = require('./validation');
 *   router.post('/', validate(createTreeSchema), ctrl.create);
 */
const { sendBadRequest } = require('../utils/responseHandler');
const MSG = require('../utils/message');

const validate = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.validateAsync(req.body, {
      abortEarly: false,   // collect ALL errors, not just the first
      stripUnknown: true,  // silently drop fields not in schema
    });
    next();
  } catch (err) {
    const details = err.details
      ? err.details.map((d) => d.message.replace(/['"]/g, ''))
      : [err.message];
    return sendBadRequest(res, MSG.VALIDATION_ERROR, details);
  }
};

module.exports = { validate };

const Joi = require('joi');

// Notification routes are mostly GET/PATCH — body only needed for admin create
const createNotificationSchema = Joi.object({
  userId:  Joi.string().uuid().required(),
  title:   Joi.string().min(1).max(200).required(),
  message: Joi.string().min(1).max(2000).required(),
  type:    Joi.string().valid('info', 'warning', 'success', 'error').default('info'),
  link:    Joi.string().uri().allow('', null),
});

module.exports = { createNotificationSchema };

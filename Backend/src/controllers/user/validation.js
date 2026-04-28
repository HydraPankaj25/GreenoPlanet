const Joi = require('joi');

const updateUserSchema = Joi.object({
  name:   Joi.string().min(2).max(80),
  phone:  Joi.string().max(20).allow('', null),
  region: Joi.string().max(100).allow('', null),
  avatar: Joi.string().uri().allow('', null),
  // password update is intentionally not in this schema — use a dedicated change-password endpoint
});

const changeRoleSchema = Joi.object({
  role: Joi.string()
    .valid('super_admin', 'staff', 'volunteer', 'donor')
    .required()
    .messages({ 'any.only': 'Role must be one of: super_admin, staff, volunteer, donor' }),
});

module.exports = { updateUserSchema, changeRoleSchema };

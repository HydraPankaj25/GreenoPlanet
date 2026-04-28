const Joi = require('joi');

const registerSchema = Joi.object({
  name:     Joi.string().min(2).max(80).required(),
  email:    Joi.string().email().required(),
  password: Joi.string().min(6).max(100).required(),
  role:     Joi.string().valid('donor', 'volunteer', 'staff', 'super_admin').default('donor'),
  phone:    Joi.string().optional().allow(''),
  region:   Joi.string().optional().allow(''),
});

const loginSchema = Joi.object({
  email:    Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema, refreshSchema };

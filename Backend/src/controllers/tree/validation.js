const Joi = require('joi');

const TREE_STATUSES = ['not_planted', 'planted', 'growing', 'needs_water', 'healthy'];

const createTreeSchema = Joi.object({
  name:        Joi.string().min(1).max(120).required(),
  species:     Joi.string().max(120).allow('', null),
  status:      Joi.string().valid(...TREE_STATUSES).default('not_planted'),
  lat:         Joi.number().min(-90).max(90).allow(null),
  lng:         Joi.number().min(-180).max(180).allow(null),
  address:     Joi.string().max(255).allow('', null),
  heightCm:    Joi.number().integer().min(0).default(0),
  campaignId:  Joi.string().uuid().allow('', null),
  volunteerId: Joi.string().uuid().allow('', null),
  donorId:     Joi.string().uuid().allow('', null),
});

const updateTreeSchema = Joi.object({
  name:        Joi.string().min(1).max(120),
  species:     Joi.string().max(120).allow('', null),
  status:      Joi.string().valid(...TREE_STATUSES),
  lat:         Joi.number().min(-90).max(90).allow(null),
  lng:         Joi.number().min(-180).max(180).allow(null),
  address:     Joi.string().max(255).allow('', null),
  heightCm:    Joi.number().integer().min(0),
  campaignId:  Joi.string().uuid().allow('', null),
  volunteerId: Joi.string().uuid().allow('', null),
  donorId:     Joi.string().uuid().allow('', null),
});

const updateStatusSchema = Joi.object({
  status: Joi.string().valid(...TREE_STATUSES).required()
    .messages({ 'any.only': `Status must be one of: ${TREE_STATUSES.join(', ')}` }),
});

const addGrowthLogSchema = Joi.object({
  heightCm: Joi.number().integer().min(0).required()
    .messages({ 'any.required': 'heightCm is required' }),
  note: Joi.string().max(1000).allow('', null),
});

const addImageSchema = Joi.object({
  caption: Joi.string().max(255).allow('', null),
});

module.exports = {
  createTreeSchema,
  updateTreeSchema,
  updateStatusSchema,
  addGrowthLogSchema,
  addImageSchema,
};

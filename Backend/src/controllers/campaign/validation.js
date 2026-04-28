const Joi = require('joi');

const CAMPAIGN_STATUSES = ['active', 'completed', 'paused'];

const createCampaignSchema = Joi.object({
  name:        Joi.string().min(2).max(200).required(),
  description: Joi.string().max(5000).allow('', null),
  target:      Joi.number().integer().min(1).default(100),
  status:      Joi.string().valid(...CAMPAIGN_STATUSES).default('active'),
  startDate:   Joi.date().iso().allow(null),
  endDate:     Joi.date().iso().min(Joi.ref('startDate')).allow(null),
  imageUrl:    Joi.string().uri().allow('', null),
});

const updateCampaignSchema = Joi.object({
  name:        Joi.string().min(2).max(200),
  description: Joi.string().max(5000).allow('', null),
  target:      Joi.number().integer().min(1),
  planted:     Joi.number().integer().min(0),
  status:      Joi.string().valid(...CAMPAIGN_STATUSES),
  startDate:   Joi.date().iso().allow(null),
  endDate:     Joi.date().iso().allow(null),
  imageUrl:    Joi.string().uri().allow('', null),
});

module.exports = { createCampaignSchema, updateCampaignSchema };

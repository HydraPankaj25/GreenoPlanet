const Joi = require('joi');

const VALID_SECTIONS = ['hero', 'about', 'stats', 'cta', 'banner'];

const updateCmsSectionSchema = Joi.object({
  title:     Joi.string().max(300).allow('', null),
  subtitle:  Joi.string().max(1000).allow('', null),
  content:   Joi.string().max(10000).allow('', null),
  imageUrl:  Joi.string().uri().allow('', null),
  isVisible: Joi.boolean(),
});

module.exports = { updateCmsSectionSchema, VALID_SECTIONS };

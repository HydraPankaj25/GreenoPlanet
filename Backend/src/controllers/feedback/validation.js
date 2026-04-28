const Joi = require('joi');

const submitFeedbackSchema = Joi.object({
  treeId:  Joi.string().uuid().allow('', null),
  rating:  Joi.number().integer().min(1).max(5).required()
    .messages({
      'any.required': 'rating is required',
      'number.min':   'rating must be at least 1',
      'number.max':   'rating must be at most 5',
    }),
  comment: Joi.string().max(2000).allow('', null),
});

module.exports = { submitFeedbackSchema };

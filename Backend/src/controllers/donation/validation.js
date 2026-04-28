const Joi = require('joi');

const createDonationSchema = Joi.object({
  amount:     Joi.number().positive().required()
    .messages({ 'any.required': 'amount is required', 'number.positive': 'amount must be positive' }),
  currency:   Joi.string().length(3).uppercase().default('INR'),
  treeCount:  Joi.number().integer().min(1).default(1),
  paymentRef: Joi.string().max(200).allow('', null),
  treeIds:    Joi.array().items(Joi.string().uuid()).default([]),
});

const updateDonationSchema = Joi.object({
  status:     Joi.string().valid('pending', 'success', 'failed'),
  paymentRef: Joi.string().max(200).allow('', null),
});

module.exports = { createDonationSchema, updateDonationSchema };

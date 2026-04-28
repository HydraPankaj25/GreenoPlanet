const Joi = require('joi');

const TASK_STATUSES   = ['pending', 'in_progress', 'completed'];
const TASK_PRIORITIES = ['low', 'medium', 'high'];

const createTaskSchema = Joi.object({
  title:       Joi.string().min(1).max(200).required(),
  description: Joi.string().max(2000).allow('', null),
  status:      Joi.string().valid(...TASK_STATUSES).default('pending'),
  priority:    Joi.string().valid(...TASK_PRIORITIES).default('medium'),
  dueDate:     Joi.date().iso().allow(null),
  treeId:      Joi.string().uuid().allow('', null),
  volunteerId: Joi.string().uuid().allow('', null),
  campaignId:  Joi.string().uuid().allow('', null),
});

const updateTaskSchema = Joi.object({
  title:       Joi.string().min(1).max(200),
  description: Joi.string().max(2000).allow('', null),
  priority:    Joi.string().valid(...TASK_PRIORITIES),
  dueDate:     Joi.date().iso().allow(null),
  treeId:      Joi.string().uuid().allow('', null),
  volunteerId: Joi.string().uuid().allow('', null),
  campaignId:  Joi.string().uuid().allow('', null),
});

const updateStatusSchema = Joi.object({
  status: Joi.string().valid(...TASK_STATUSES).required()
    .messages({ 'any.only': `Status must be one of: ${TASK_STATUSES.join(', ')}` }),
});

module.exports = { createTaskSchema, updateTaskSchema, updateStatusSchema };

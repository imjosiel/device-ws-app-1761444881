import Joi from 'joi';

export const deviceCreateSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  mac: Joi.string().trim().min(1).max(32).required()
});

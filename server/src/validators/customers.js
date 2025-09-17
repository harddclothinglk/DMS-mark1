const Joi = require("joi");

const customerCreate = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().optional(),
  phone: Joi.string().optional(),
  addresses: Joi.array()
    .items(
      Joi.object({
        line1: Joi.string().required(),
        city: Joi.string().optional(),
        country: Joi.string().optional(),
      })
    )
    .default([]),
});

const customerUpdate = customerCreate; // all optional on patch:
const customerPatch = Joi.object({
  name: Joi.string().min(2),
  email: Joi.string().email(),
  phone: Joi.string(),
  addresses: Joi.array().items(
    Joi.object({
      line1: Joi.string().required(),
      city: Joi.string(),
      country: Joi.string(),
    })
  ),
});

module.exports = { customerCreate, customerPatch };

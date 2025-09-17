const Joi = require("joi");

const productCreate = Joi.object({
  name: Joi.string().min(2).required(),
  sku: Joi.string().trim().required(),
  price: Joi.number().integer().min(0).required(), // use minor units if you want
  currency: Joi.string().default("LKR"),
  description: Joi.string().allow("").optional(),
  images: Joi.array().items(Joi.string().uri()).default([]),
  stock: Joi.number().integer().min(0).default(0),
  active: Joi.boolean().default(true),
});

const productUpdate = productCreate.fork(["name", "sku", "price"], (s) =>
  s.optional()
);

module.exports = { productCreate, productUpdate };

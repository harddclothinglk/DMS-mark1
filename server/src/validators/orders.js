const Joi = require("joi");

const orderCreate = Joi.object({
  customerId: Joi.string().required(),
  items: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().required(),
        variantId: Joi.string().optional(),
        qty: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
  shipping: Joi.number().integer().min(0).default(0),
  discount: Joi.number().integer().min(0).default(0),
  currency: Joi.string().default("LKR"),
  status: Joi.string()
    .valid("pending", "paid", "shipped", "delivered", "cancelled")
    .default("pending"),
});

module.exports = { orderCreate };

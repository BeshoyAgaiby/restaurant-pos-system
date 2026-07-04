import Joi from "joi";
const idValidation = Joi.string().hex().length(24).required();
const createOrderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().hex().length(24).required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
});

const getOrderSchema = Joi.object({
  id: idValidation,
});

const deleteOrderSchema = Joi.object({
  id: idValidation,
});

export {createOrderSchema, getOrderSchema, deleteOrderSchema}
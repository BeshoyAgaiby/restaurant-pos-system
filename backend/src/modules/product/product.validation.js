import Joi from 'joi'

let idValidate = Joi.string().hex().length(24).required();

export const createProductValidation = Joi.object({
    name:Joi.string().max(100).min(3).required('name is required').trim(),
    price:Joi.number().required().min(0),
    isValid:Joi.boolean().default(true),
    categoryId:idValidate,

})

export const getProductValidation = Joi.object({
    id:idValidate
})

export const updateProductValidation = Joi.object({
    id:idValidate,
    name:Joi.string().max(100).min(3).trim(),
    price:Joi.number().min(0),
    categoryId: Joi.string().hex().length(24),
    isValid:Joi.boolean().default(true),
})
export const deleteProductValidation = Joi.object({
    id:idValidate
})
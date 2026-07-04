import Joi from 'joi'

let idValidate = Joi.string().hex().length(24).required();

export const createCategoryValidation = Joi.object({
    name:Joi.string().max(100).min(3).required('name is required').trim(),
})

export const getCategoryValidation = Joi.object({
    id:idValidate
})

export const updateCategoryValidation = Joi.object({
    id:idValidate,
    name:Joi.string().max(100).min(3).trim(),
})
export const deleteCategoryValidation = Joi.object({
    id:idValidate
})
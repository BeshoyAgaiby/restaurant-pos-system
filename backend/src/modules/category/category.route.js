import express from 'express';
import * as category from './categorycontroller.js'
import {uploadSingleFile} from "../../multer/fileUpload.js"
import {validate} from "../../middleWare/vlidation.js"
import * as validationSchema from "./category.validation.js"
const categoryRoute=express.Router();

categoryRoute.route("/")
.get(category.getAllCategories)
.post(uploadSingleFile("image","category"),validate(validationSchema.createCategoryValidation),category.createCategory)

categoryRoute.route('/:id')
.get(validate(validationSchema.getCategoryValidation),category.getSingleCategory)
.put(uploadSingleFile("image","category"),validate(validationSchema.updateCategoryValidation),category.updateCategory)
.delete(validate(validationSchema.deleteCategoryValidation),category.deleteCategory)

export default categoryRoute;
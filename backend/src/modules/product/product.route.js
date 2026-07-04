import express from 'express';
import * as product from './product.controller.js'
import {uploadSingleFile} from "../../multer/fileUpload.js"
import {validate} from "../../middleWare/vlidation.js"
import * as validationSchema from "./product.validation.js"
const productRoute=express.Router();

productRoute.route("/")
.get(product.getProducts)
.post(uploadSingleFile("imageCover","product"),validate(validationSchema.createProductValidation),product.createProduct)

productRoute.route('/:id')
.get(validate(validationSchema.getProductValidation),product.getProduct)
.put(uploadSingleFile("imageCover","product"),validate(validationSchema.updateProductValidation),product.updateProduct)
.delete(validate(validationSchema.deleteProductValidation),product.deleteProduct)

export default productRoute;
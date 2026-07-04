import { AppError } from "../../utilities/AppError.js";
import catchError from "../../utilities/CatchError.js";
import { productModel } from "../../../database/models/productModel.js";

const createProduct = catchError(async (req, res, next) => {
  req.body.imageCover = req.file ? req.file.filename : null;
  let product = new productModel(req.body);
  await product.save();
  if (!product) return next(new AppError("product not found ", 404));
  return res.status(201).json({ message: "success", product });
});

const getProducts = catchError(async (req, res, next) => {
  let {categoryId} = req.query;
  let product;
  if (categoryId) {
    product = await productModel.find({ categoryId });
  } else {
    product = await productModel.find();
  }
  if (!product) return next(new AppError("product not found ", 404));
  return res.status(200).json({ message: "success", product });
});

const getProduct = catchError(async (req, res, next) => {
  let product = await productModel.findById(req.params.id);
  if (!product) return next(new AppError("product not found ", 404));
  return res.status(200).json({ message: "success", product });
});

const updateProduct = catchError(async (req, res, next) => {
  if (req.file) {
    req.body.imageCover = req.file.filename;
  }
  let product = await productModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!product) return next(new AppError("product not found ", 404));
  return res.status(200).json({ message: "success", product });
});

const deleteProduct = catchError(async (req, res, next) => {
  let product = await productModel.findByIdAndDelete(req.params.id, {new: true,});
  if (!product) return next(new AppError("product not found", 404));
  return res.status(200).json({ message: "success", product });
});

export {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
}

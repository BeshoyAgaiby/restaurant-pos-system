import { categoryModel } from "../../../database/models/categoryModel.js";
import { AppError } from "../../utilities/AppError.js";
import catchError from "../../utilities/CatchError.js";

const createCategory = catchError(async (req, res, next) => {
  req.body.image = req.file ? req.file.filename : null;
  const category = new categoryModel(req.body);
  await category.save();
  if (!category) {
    return next(new AppError("Category not created", 400));
  }
  res.status(201).json({ message: "success", category });
})

const getAllCategories = catchError(async (req, res, next) => {
  const categories = await categoryModel.find();
  if (!categories) {
    return next(new AppError("No categories found", 404));
  }
  res.status(200).json({ message: "success", categories });
});

const getSingleCategory = catchError(async (req, res, next) => {
  const category = await categoryModel.findById(req.params.id);
  if (!category) {
    return next(new AppError("Category not found", 404));
  }
  res.status(200).json({ message: "success", category });
});

const updateCategory = catchError(async (req, res, next) => {
  if (req.file) {
    req.body.image = req.file.filename;
  }
  const category = await categoryModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );
  if (!category) {
    return next(new AppError("Category not found", 404));
  }
  res.status(200).json({ message: "success", category });
});

const deleteCategory = catchError(async (req, res, next) => {
  const category = await categoryModel.findByIdAndDelete(req.params.id, {
    new: true,
  });
  if (!category) {
    return next(new AppError("Category not found", 404));
  }
  res.status(200).json({ message: "success", category });
});

export {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
};

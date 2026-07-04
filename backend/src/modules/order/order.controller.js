import { orderModel } from "../../../database/models/orderModel.js";
import { productModel } from "../../../database/models/productModel.js";
import { AppError } from "../../utilities/AppError.js";
import catchError from "../../utilities/CatchError.js";

const createOrder = catchError(async (req, res, next) => {
  const { items } = req.body;
  if (!items || items.length === 0)
    return next(new AppError("items is required", 400));

  const orderItems = [];
  for (const item of items) {
    const product = await productModel.findById(item.productId);

    if (!product) return next(new AppError("Product not found", 404));

    orderItems.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    });
  }

  const totalPrice = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const lastOrder = await orderModel.findOne().sort({ orderNumber: -1 });

  let orderNumber = 1001;

  if (lastOrder) {
    orderNumber = lastOrder.orderNumber + 1;
  }

  const order = new orderModel({ orderNumber, items: orderItems, totalPrice });
  await order.save();
  return res.status(201).json({ message: "Success", order });
});
const getOrders = catchError(async (req, res, next) => {
  const orders = await orderModel.find();
  if (!orders || orders.length === 0)
    return next(new AppError("there is no orders", 404));
  return res.status(200).json({ message: "Success", orders });
});

const getOrder = catchError(async (req, res, next) => {
  const order = await orderModel.findById(req.params.id);
  if (!order) return next(new AppError("there is no order", 404));
  return res.status(200).json({ message: "Success", order });
});

const deleteOrder = catchError(async (req, res, next) => {
  const order = await orderModel.findByIdAndDelete(req.params.id, {
    new: true,
  });
  if (!order) return next(new AppError("there is no order", 404));
  return res.status(200).json({ message: "Success", order });
});

export { createOrder, getOrders, getOrder, deleteOrder };

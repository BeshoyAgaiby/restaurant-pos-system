import express from 'express';
import * as order from "./order.controller.js";
import {validate} from "../../middleWare/vlidation.js"
import * as validationSchema from "./order.validation.js"

const orderRouter = express.Router();

orderRouter.route("/")
.post(validate(validationSchema.createOrderSchema), order.createOrder)
.get(order.getOrders)

orderRouter.route("/:id")
.get(validate(validationSchema.getOrderSchema),order.getOrder)
.delete(validate(validationSchema.deleteOrderSchema),order.deleteOrder);



export default orderRouter;
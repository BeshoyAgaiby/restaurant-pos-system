import { Schema, model } from "mongoose";

const orderSchema = new Schema(
  {
    orderNumber: {
      type: Number,
      unique: true,
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "product",
        },
        name: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],
    totalPrice: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['cash']
    }
  },
  {
    timestamps: true,
  },
);

export const orderModel = model("Order", orderSchema);

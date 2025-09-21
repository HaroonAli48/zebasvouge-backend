import mongoose from "mongoose";
import productModel from "./productModel.js";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: false },
  items: { type: Array, required: true },

  amount: { type: Number, required: true },

  guestDetails: {
    name: { type: String },
    phone: { type: String },
    address: { type: String },
  },

  address: { type: Object },
  status: { type: String, required: true, default: "Order Placed" },
  paymentMethod: { type: String },
  payment: { type: Boolean, default: false },
  date: { type: Number, default: Date.now },
});
const orderModel =
  mongoose.models.Order || mongoose.model("Order", orderSchema);
export default orderModel;

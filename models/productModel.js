import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  subCategory: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: Array, required: false },
  sizes: { type: Array, required: true },
  colours: { type: Array, required: true },
  image: { type: Array, required: true },
  date: { type: Date, required: false, default: Date.now },
  stock: { type: Boolean, default: true },
  discount: { type: Number, default: 0 },
});

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);
export default productModel;

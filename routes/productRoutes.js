import express from "express";
import {
  addProduct,
  listProducts,
  removeProduct,
  singleProduct,
  addReview,
  getReviews,
  updateStock,
  updateProduct,
} from "../controllers/productController.js";
import authUser from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const productRouter = express.Router();
productRouter.post("/add", upload.array("images", 4), addProduct);
productRouter.post("/update", updateStock);
productRouter.post("/remove", removeProduct);
productRouter.get("/list", listProducts);
productRouter.post("/edit", updateProduct);
productRouter.get("/single", singleProduct);
productRouter.post("/addReview", authUser, addReview);
productRouter.post("/getReviews", getReviews);

export default productRouter;

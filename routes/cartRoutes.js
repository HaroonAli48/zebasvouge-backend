import express from "express";
import {
  addToCart,
  delCart,
  getUserCart,
  updateCart,
} from "../controllers/cartController.js";
import authUser from "../middleware/auth.js";

const cartRoute = express.Router();

cartRoute.post("/add", authUser, addToCart);
cartRoute.post("/update", authUser, updateCart);
cartRoute.post("/get", authUser, getUserCart);
cartRoute.delete("/del", authUser, delCart);

export default cartRoute;

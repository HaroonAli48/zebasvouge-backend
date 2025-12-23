import express from "express";
import {
  placeOrder,
  getUserOrders,
  getOrders,
  getProductsFromOrder,
  deleteOrder,
  updateOrderStatus,
} from "../controllers/OrderController.js";
import authUser from "../middleware/auth.js";

const router = express.Router();

router.post("/place", authUser, placeOrder);
router.get("/userorders", authUser, getUserOrders);
router.get("/get", getOrders);
router.get("/getproduct", getProductsFromOrder);
router.post("/delete", deleteOrder);
router.post("/updateStatus", updateOrderStatus);

export default router;

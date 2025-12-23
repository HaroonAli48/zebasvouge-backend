import express from "express";
import {
  registerUser,
  loginUser,
  adminLogin,
} from "../controllers/userController.js";
import authUser from "../middleware/auth.js";

const userRouter = express.Router();
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/profile", authUser, (req, res) => {
  res.json({
    success: true,
    userId: req.userId,
    userEmail: req.useremail,
    message: "User Authenticated",
    Username: req.username,
  });
});
userRouter.post("/admin", adminLogin);

export default userRouter;

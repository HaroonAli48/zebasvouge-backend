import express from "express";
import dotenv from "dotenv";
import mongoDb from "./config/mongoDb.js";
import productRouter from "./routes/productRoutes.js";
import cors from "cors";
import userRouter from "./routes/userRoutes.js";
import cartRoute from "./routes/cartRoutes.js";
import router from "./routes/orderRoutes.js";
import connectCloudinary from "./config/cloudinary.js";
import categoryRouter from "./routes/categoryRoutes.js";
import imagesRouter from "./routes/imagesRouter.js";

const app = express();
app.use(express.json());
const port = 8080;
dotenv.config();
connectCloudinary();
app.use(cors());

mongoDb();

app.use("/api/product", productRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRoute);
app.use("/api/order", router);
app.use("/api/cat", categoryRouter);
app.use("/api/images", imagesRouter);

app.get("/", (req, res) => {
  res.send("HMH studio server");
});

app.listen(port, () => {
  console.log(port);
});

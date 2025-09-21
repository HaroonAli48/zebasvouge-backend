import express from "express";
import {
  addCategory,
  addHeading,
  addSubCategory,
  deleteCategory,
  deleteHeading,
  deleteSubCategory,
  getCategory,
  getHeading,
  getSubCategory,
} from "../controllers/CategoryController.js";

const categoryRouter = express.Router();

categoryRouter.post("/add", addCategory);
categoryRouter.post("/addSubCategory", addSubCategory);
categoryRouter.post("/addHeading", addHeading);
categoryRouter.get("/get", getCategory);
categoryRouter.get("/getSubCategory", getSubCategory);
categoryRouter.get("/getHeading", getHeading);
categoryRouter.delete("/delete", deleteCategory);
categoryRouter.delete("/deleteSub", deleteSubCategory);
categoryRouter.delete("/deleteHeading", deleteHeading);

export default categoryRouter;

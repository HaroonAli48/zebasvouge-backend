import productModel from "../models/productModel.js";
import { v2 as cloudinary } from "cloudinary";

const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      colours,
      type,
    } = req.body;

    const files = req.files || [];

    const imagesUrl = await Promise.all(
      files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const productData = {
      name,
      description,
      category,
      subCategory,
      price: Number(price),
      type: type ? JSON.parse(type) : [],
      sizes: JSON.parse(sizes),
      colours: JSON.parse(colours),
      image: imagesUrl,
    };

    const product = new productModel(productData);
    await product.save();

    res.json({ success: true, message: "Product Added", product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const removeProduct = async (req, res) => {
  try {
    const { id } = req.body;

    const deletedProduct = await productModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const updateStock = async (req, res) => {
  try {
    const { id, stock } = req.body;

    const updatedProduct = await productModel.findByIdAndUpdate(
      id,
      { stock },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Stock updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating stock:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const singleProduct = async (req, res) => {
  try {
    const { id } = req.body;
    const product = await productModel.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const addReview = async (req, res) => {
  try {
    const { userId, itemId, message } = req.body;

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Not signed in." });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    let reviewData = userData.reviewData || {};
    if (!Array.isArray(reviewData[itemId])) {
      reviewData[itemId] = [];
    }
    reviewData[itemId].push(message);

    // Update the user document in the database
    await userModel.findByIdAndUpdate(userId, { reviewData });

    res.status(200).json({ success: true, message: { reviewData } });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
};

const getReviews = async (req, res) => {
  try {
    const { itemId } = req.body; // Item ID to fetch reviews for

    if (!itemId) {
      return res
        .status(400)
        .json({ success: false, message: "Item ID is required" });
    }

    // Find users who have reviewed this item
    const usersWithReviews = await userModel.find({
      [`reviewData.${itemId}`]: { $exists: true },
    });

    // Extract reviews
    const reviews = usersWithReviews.map((user) => ({
      userName: user.name,
      review: user.reviewData[itemId],
    }));

    res.status(200).json({ success: true, reviews });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export {
  addProduct,
  removeProduct,
  addReview,
  getReviews,
  updateStock,
  listProducts,
  singleProduct,
};

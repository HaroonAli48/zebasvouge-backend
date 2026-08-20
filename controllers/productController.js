import ImageModel from "../models/ImageModel.js";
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

const updateProduct = async (req, res) => {
  try {
    const {
      id,
      name,
      description,
      price,
      discount,
      category,
      subCategory,
      sizes,
      colours,
      bestseller,
      hotSeller,
      stock,
    } = req.body;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Product ID is required" });
    }

    const updateFields = {};

    if (name !== undefined) updateFields.name = name;
    if (description !== undefined) updateFields.description = description;
    if (price !== undefined)
      updateFields.price = parseFloat(Number(price).toFixed(2));
    if (discount !== undefined)
      updateFields.discount = parseFloat(Number(discount).toFixed(2));
    if (category !== undefined) updateFields.category = category;
    if (subCategory !== undefined) updateFields.subCategory = subCategory;
    if (sizes !== undefined) {
      updateFields.sizes =
        typeof sizes === "string" ? JSON.parse(sizes) : sizes;
    }
    if (colours !== undefined) {
      updateFields.colours =
        typeof colours === "string" ? JSON.parse(colours) : colours;
    }
    if (bestseller !== undefined)
      updateFields.bestseller = bestseller === "true" || bestseller === true;
    if (hotSeller !== undefined)
      updateFields.hotSeller = hotSeller === "true" || hotSeller === true;
    if (stock !== undefined) updateFields.stock = stock;

    const updatedProduct = await productModel.findByIdAndUpdate(
      id,
      updateFields,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Update error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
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

    await userModel.findByIdAndUpdate(userId, { reviewData });

    res.status(200).json({ success: true, message: { reviewData } });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
};

const getReviews = async (req, res) => {
  try {
    const { itemId } = req.body;

    if (!itemId) {
      return res
        .status(400)
        .json({ success: false, message: "Item ID is required" });
    }

    const usersWithReviews = await userModel.find({
      [`reviewData.${itemId}`]: { $exists: true },
    });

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

const addImage = async (req, res) => {
  try {
    const urls = await Promise.all(
      ["pic1", "pic2", "pic3"].map(async (key) => {
        if (req.files[key]) {
          const result = await cloudinary.uploader.upload(
            req.files[key][0].path,
            { resource_type: "image" },
          );

          return result.secure_url;
        }

        return null;
      }),
    );

    // Delete all previous image documents
    await ImageModel.deleteMany({});

    // Save the new images
    const newImage = new ImageModel({
      pic1: urls[0],
      pic2: urls[1],
      pic3: urls[2],
    });

    await newImage.save();

    res.json({
      success: true,
      message: "Images uploaded successfully!",
      data: newImage,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Upload failed",
      error: err.message,
    });
  }
};

const getImages = async (req, res) => {
  try {
    const images = await ImageModel.findOne().sort({ _id: -1 });

    res.json({
      success: true,
      data: images,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Failed to get images",
    });
  }
};


export {
  addProduct,
  removeProduct,
  addReview,
  getReviews,
  updateStock,
  addImage,
  getImages,
  listProducts,
  singleProduct,
  updateProduct,
};

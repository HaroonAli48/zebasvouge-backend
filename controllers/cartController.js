import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size, colour } = req.body;

    if (userId) {
      const userData = await userModel.findById(userId);
      let cartData = userData.cartData || {};

      const key = `${size}-${colour}`;

      if (!cartData[itemId]) cartData[itemId] = {};

      if (cartData[itemId][key]) {
        cartData[itemId][key] += 1;
      } else {
        cartData[itemId][key] = 1;
      }

      await userModel.findByIdAndUpdate(userId, { cartData });

      res.status(200).json({ success: true, message: "Added to Cart" });
    } else {
      res.status(401).json({ success: false, message: "Not signed in." });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size, quantity } = req.body;

    // ✅ validate input
    if (!userId || !itemId || !size) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields (userId, itemId, size)",
      });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {}; // ✅ make sure it exists

    if (quantity === 0) {
      // ✅ remove the size entry
      if (cartData[itemId]) {
        delete cartData[itemId][size];

        // ✅ if item has no sizes left, remove the item completely
        if (Object.keys(cartData[itemId]).length === 0) {
          delete cartData[itemId];
        }
      }
    } else {
      // ✅ add or update item
      if (!cartData[itemId]) {
        cartData[itemId] = {};
      }
      cartData[itemId][size] = quantity;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cartData, // ✅ return updated cart so frontend stays in sync
    });
  } catch (error) {
    console.error("Cart update error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getUserCart = async (req, res) => {
  try {
    const userId = req.userId; // ✅ from middleware, not req.body

    const userData = await userModel.findById(userId).lean();
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const delCart = async (req, res) => {
  try {
    const id = req.userId;
    const delCart = await userModel.findByIdAndUpdate(id, {
      $set: { cartData: [] },
    });
  } catch (err) {
    console.log(err);
    res.status(404).json({ success: false, message: err.message });
  }
};

export { addToCart, delCart, getUserCart, updateCart };

import express from "express";
import {
  addToCart,
  removeItem,
  updateQuantity,
  getCart,
} from "../controllers/cartController.js";

const router = express.Router();

// Add to cart
router.post("/add", addToCart);

// Remove item froam cart
router.post("/remove", removeItem);

// Update item quantity in cart
router.post("/update", updateQuantity);

// Get cart for user
router.get("/:userId", getCart);

export default router;

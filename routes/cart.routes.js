import express from "express";
import {
  addToCart,
  clearCart,
  decreaseProductQty,
  removeProductFromCart,
  userCart,
} from "../controllers/cart.controller.js";
import { isAuthenticated } from "../middlewares/Auth.js";

const router = express.Router();

// add to cart
// @api - /api/cart/add
router.post("/add", isAuthenticated, addToCart);

// get user cart
router.get("/user", isAuthenticated, userCart);

// remove product from cart
router.delete("/remove/:productId", isAuthenticated, removeProductFromCart);

// clear cart
router.delete("/clear", isAuthenticated, clearCart);

// decrease qty
router.post("/decreaseQty", isAuthenticated, decreaseProductQty);

export default router;

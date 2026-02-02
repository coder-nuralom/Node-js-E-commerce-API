import { Cart } from "../models/cart.model.js";

// add to cart
export const addToCart = async (req, res) => {
  const { productId, title, price, qty } = req.body;

  if (!productId || !title || !price || !qty) {
    return res.status(400).json({
      message: "Please Enter a valid Product",
      success: false,
    });
  }

  const userId = req.user._id;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].qty += qty;
      cart.items[itemIndex].price += price * qty;
    } else {
      cart.items.push({ productId, title, price, qty });
    }
    await cart.save();
    return res.status(200).json({
      message: "Item added to cart.!",
      success: true,
      cart,
    });
  } catch (error) {
    console.error(
      "Something went Worng. Failed to add product in cart.",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong. Failed to add Product.",
      success: false,
    });
  }
};

// get user cart
export const userCart = async (req, res) => {
  const userId = req.user._id;
  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found.!",
        success: false,
      });
    }
    return res.status(200).json({
      message: "User Cart",
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Something went wrong.Server Failed.", error.message);
    return res.status(500).json({
      message: "Something went wrong.Server Failed.",
      success: false,
    });
  }
};

// remove product from cart
export const removeProductFromCart = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user._id;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        message: "cart not found",
        success: false,
      });
    }
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId,
    );

    await cart.save();
    return res.status(200).json({
      message: "Product has been removed from cart.",
      success: true,
    });
  } catch (error) {
    console.error(
      "Something went wrong! Failed to remove product!",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong! Failed to remove product!",
      success: false,
    });
  }
};

// clear cart
export const clearCart = async (req, res) => {
  const userId = req.user._id;

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart empty.!",
        success: false,
      });
    } else {
      cart.items = [];
    }
    await cart.save();

    return res.status(200).json({
      message: "Cart Cleared successfully..!",
      success: true,
    });
  } catch (error) {
    console.error(
      "Something went wrong. Failed to clear cart.!",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong.! Failed to clear cart.!",
      success: false,
    });
  }
};

// decrease quantity from cart
export const decreaseProductQty = async (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({
      message: "Invalid Product or Quantity.!",
      success: false,
    });
  }

  const userId = req.user._id;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found.!",
        success: false,
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (itemIndex > -1) {
      const item = cart.items[itemIndex];

      if (item.qty > qty) {
        const pricePerUnit = item.price / item.qty;
        item.qty -= qty;
        item.price -= pricePerUnit * qty;
      } else {
        cart.items.splice(itemIndex, 1);
      }
    } else {
      return res.status(404).json({
        message: "Ivalid Product Id. No product found.!",
        success: false,
      });
    }

    await cart.save();
    return res.status(200).json({
      message: "Item decreased successfully.!",
      success: true,
      cart,
    });
  } catch (error) {
    console.error(
      "Something went wrong.Failed to decrease quantity.",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong.! Failed decrease product quantity.",
      success: false,
    });
  }
};

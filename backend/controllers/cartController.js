import Cart from "../models/Cart.js";

// Add items to cart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body; // Pull userId from body

    // Fallback to 1 if quantity isn't sent in the request
    const itemQuantity = Number(quantity) || 1;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Create a brand new cart if it doesn't exist
      cart = new Cart({
        userId,
        items: [{ productId, quantity: itemQuantity }],
      });
    } else {
      // Check if the product is already in the cart
      const item = cart.items.find(
        (item) => item.productId.toString() === productId,
      );

      if (item) {
        // If it exists, increment the quantity
        item.quantity += itemQuantity;
      } else {
        // If it's a new item, push it to the items array
        cart.items.push({ productId, quantity: itemQuantity });
      }
    }

    await cart.save();
    res.json({
      message: "Item added to cart",
      cart,
    });
  } catch (error) {
    // Helpful trick: Log the actual error to your terminal so you can see it!
    console.error("Add to Cart Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Remove an item from cart
export const removeItem = async (req, res) => {
  try {
    const { productId, userId } = req.body;
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId,
    );

    await cart.save();
    res.json({ message: "Item removed from cart", cart });
  } catch (error) {
    console.error("Remove Item Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update item quantity in cart
export const updateQuantity = async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body;
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId,
    );

    if (item) {
      item.quantity = quantity;
      await cart.save();
      res.json({ message: "Cart updated", cart });
    } else {
      res.status(404).json({ message: "Item not found in cart" });
    }
  } catch (error) {
    console.error("Update Quantity Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get user cart by userId
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return res.status(404).json({ message: "Cart not found for this user" });
    }

    res.json(cart);
  } catch (error) {
    console.error("Get Cart Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

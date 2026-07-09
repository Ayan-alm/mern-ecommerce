import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Cart() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);

  // Load cart data
  const loadCart = async () => {
    if (!userId) return;
    const res = await api.get(`/cart/${userId}`);
    setCart(res.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  // remove item from cart
  const removeItem = async (productId) => {
    await api.post("/cart/remove", { userId, productId });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // update item quantity
  const updateQuantity = async (productId, quantity) => {
    if (quantity === 0) {
      await removeItem(productId);
      return;
    }

    await api.post("/cart/update", { userId, productId, quantity });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (!cart) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-gray-500 font-medium">
        Loading your shopping cart...
      </div>
    );
  }

  const total = cart.items.reduce(
    (acc, item) => acc + item.productId.price * item.quantity,
    0,
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">
        Shopping Cart
      </h1>

      {cart.items.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <p className="text-gray-400 text-5xl mb-4">🛒</p>
          <p className="text-gray-600 font-medium text-lg mb-4">
            Your cart is currently empty.
          </p>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition-all"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        /* Responsive Grid: Column separation matches Checkout layout styling */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column: Interactive Items Container Card */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="divide-y divide-gray-100">
              {cart.items.map((item) => (
                <div
                  key={item.productId._id}
                  className="flex flex-col sm:flex-items sm:flex-row items-center gap-6 py-6 first:pt-0 last:pb-0"
                >
                  {/* Clean Bordered Product Image Box */}
                  <img
                    src={item.productId.image}
                    alt={item.productId.title}
                    className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-xl border border-gray-100 shadow-inner flex-shrink-0"
                  />

                  {/* Item Description metadata */}
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer mb-1">
                      {item.productId.title}
                    </h2>
                    <p className="text-gray-500 font-medium text-sm">
                      ${item.productId.price.toFixed(2)} each
                    </p>
                  </div>

                  {/* Upgraded Segmented Quantity Toggles */}
                  <div className="flex items-center border border-gray-200 bg-gray-50/50 rounded-xl p-1 shadow-sm">
                    <button
                      onClick={() =>
                        updateQuantity(item.productId._id, item.quantity - 1)
                      }
                      className="w-8 h-8 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 font-bold rounded-lg flex items-center justify-center transition-all text-sm active:scale-95"
                    >
                      -
                    </button>
                    <span className="font-semibold text-gray-900 text-center w-10 text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId._id, item.quantity + 1)
                      }
                      className="w-8 h-8 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 font-bold rounded-lg flex items-center justify-center transition-all text-sm active:scale-95"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Subtotal Calculation and Inline Remove Text action */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-end gap-4 sm:gap-1.5 justify-between w-full sm:w-auto border-t sm:border-0 pt-4 sm:pt-0 border-gray-100">
                    <p className="font-extrabold text-gray-900 text-base sm:text-lg">
                      ${(item.productId.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.productId._id)}
                      className="text-sm font-semibold text-red-500 hover:text-red-700 hover:bg-red-50/70 px-2.5 py-1.5 rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Summary Pane & Uniform Checkout CTA */}
          <div className="lg:col-span-1 lg:sticky lg:top-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Cart Total
              </h2>

              {/* Order breakdown fields */}
              <div className="space-y-3 border-b border-gray-200 pb-4 mb-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.items.length} items)</span>
                  <span className="font-medium text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Estimation</span>
                  <span className="text-green-600 font-semibold uppercase tracking-wide text-xs bg-green-50 px-2 py-0.5 rounded-md">
                    Calculated next
                  </span>
                </div>
              </div>

              {/* Total Summary String */}
              <div className="flex justify-between items-baseline mb-6">
                <span className="text-base font-semibold text-gray-800">
                  Estimated Total
                </span>
                <span className="text-2xl font-black text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Uniform Forwarding Button Action */}
              <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md shadow-blue-100 transition-all active:scale-[0.99]"
                onClick={() => navigate("/checkout-address")}
              >
                Proceed to Check Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

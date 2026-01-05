import { useState } from "react";
import { useCart } from "../Context/CartContext";
import axios from "axios";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();
  const [tableNumber, setTableNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Use env variable for backend URL
  const API_BASE = import.meta.env.VITE_API_URL;

  const handleCheckout = async () => {
    if (!tableNumber) {
      setMessage("Please enter table number");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Cart is empty");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const orderData = {
        items: cartItems.map((item) => ({
          menuId: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        tableNumber,
        total: cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
      };

      const res = await axios.post(`${API_BASE}/api/orders/create`, orderData);

      setMessage("Order placed successfully!");
      setTableNumber("");
      // Clear cart after order
      cartItems.forEach((item) => removeFromCart(item._id));
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul className="space-y-2 mb-4">
          {cartItems.map((item) => (
            <li key={item._id} className="flex justify-between items-center border-b py-2">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p>₹{item.price} x {item.quantity}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => decreaseQty(item._id)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >-</button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item._id)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >+</button>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <input
        type="number"
        placeholder="Table Number"
        value={tableNumber}
        onChange={(e) => setTableNumber(e.target.value)}
        className="w-full px-4 py-2 border rounded mb-4"
      />

      <button
        onClick={handleCheckout}
        disabled={loading || cartItems.length === 0}
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
      >
        {loading ? "Placing Order..." : "Checkout"}
      </button>

      {message && <p className="mt-2 text-center text-red-600">{message}</p>}
    </div>
  );
};

export default Cart;

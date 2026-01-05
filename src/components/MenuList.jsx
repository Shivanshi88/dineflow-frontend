import { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../Context/CartContext";

const MenuList = () => {
  const [menuItems, setMenuItems] = useState([]);
  const { cartItems, addToCart, removeFromCart, increaseQty, decreaseQty } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/menu");
        setMenuItems(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMenu();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {menuItems.map(item => (
        <div key={item._id} className="bg-white p-4 rounded shadow flex flex-col justify-between">
          <img src={item.image} alt={item.title} className="h-40 w-full object-cover rounded mb-2"/>
          <h3 className="font-semibold text-lg">{item.title}</h3>
          <p className="text-gray-600">{item.description}</p>
          <p className="font-bold mt-2">₹{item.price}</p>

          {/* Add / Remove / Qty Buttons */}
          {cartItems.find(i => i._id === item._id) ? (
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => decreaseQty(item._id)}
                className="bg-gray-300 px-2 rounded"
              >-</button>
              <span>{cartItems.find(i => i._id === item._id).quantity}</span>
              <button
                onClick={() => increaseQty(item._id)}
                className="bg-gray-300 px-2 rounded"
              >+</button>
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-500 text-white px-2 rounded"
              >Remove</button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(item)}
              className="bg-green-500 text-white mt-3 py-1 rounded hover:bg-green-600"
            >
              Add to Cart
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default MenuList;

// src/components/MenuCard.jsx
import { useCart } from "../Context/CartContext";

const MenuCard = ({ item }) => {
  const { cartItems, addToCart, removeFromCart, increaseQty, decreaseQty } = useCart();
  const inCart = cartItems.find(i => i._id === item._id);

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col justify-between h-full">
      <div className="flex-1">
        <img
          src={item.image}
          alt={item.title}
          className="h-40 w-full object-cover rounded mb-2"
        />
        <h3 className="font-semibold text-lg">{item.title}</h3>
        <p className="text-gray-600">{item.description}</p>
      </div>

      <div className="mt-2 flex flex-col">
        <p className="font-bold mb-2">₹{item.price}</p>

        {inCart ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQty(item._id)}
              className="bg-gray-300 px-2 rounded"
            >-</button>
            <span>{inCart.quantity}</span>
            <button
              onClick={() => increaseQty(item._id)}
              className="bg-gray-300 px-2 rounded"
            >+</button>
            <button
              onClick={() => removeFromCart(item._id)}
              className="bg-red-500 text-white px-2 rounded"
            >
              Remove
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(item)}
            className="bg-green-500 text-white py-1 rounded hover:bg-green-600"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default MenuCard;

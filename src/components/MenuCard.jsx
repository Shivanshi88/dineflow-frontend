import { useCart } from "../Context/CartContext";

const MenuCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col">
      {item.image && <img src={item.image} alt={item.name} className="h-40 w-full object-cover rounded mb-2" />}
      <h3 className="font-semibold text-lg">{item.name}</h3>
      <p className="text-gray-600 text-sm mb-2">{item.description}</p>
      <p className="font-bold mb-2">₹{item.price}</p>
      <button
        onClick={() => addToCart(item)}
        className="mt-auto bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default MenuCard;

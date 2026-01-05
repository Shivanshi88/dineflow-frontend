// src/components/MenuList.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import MenuCard from "./MenuCard";

const MenuList = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Use Vite env variables
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/menu`);
        console.log("Menu API response:", res.data);
        setMenuItems(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Fetch menu error:", err);
        setError("Failed to load menu. Please try again later.");
        setMenuItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [API_URL]); // ✅ include API_URL in dependency array

  if (loading) return <p className="pt-20 text-center text-lg">Loading menu...</p>;
  if (error) return <p className="pt-20 text-center text-red-600">{error}</p>;
  if (!menuItems.length)
    return <p className="pt-20 text-center text-gray-500">No dishes available 🍽️</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {menuItems.map(item => (
        <MenuCard key={item._id} item={item} />
      ))}
    </div>
  );
};

export default MenuList;

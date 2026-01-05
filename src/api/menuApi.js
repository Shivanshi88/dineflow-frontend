import axios from "axios";

// Fetch all menu items
export const fetchMenuItems = async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/menu`);
    return res.data;
  } catch (err) {
    console.error("MENU RESPONSE 👉", err);
    return [];
  }
};

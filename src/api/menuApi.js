import axios from "axios";

// Fetch all menu items
export const fetchMenuItems = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/menu");
    return res.data;
  } catch (err) {
    console.error("MENU RESPONSE 👉", err);
    return [];
  }
};

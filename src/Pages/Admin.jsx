import { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [newMenu, setNewMenu] = useState({ name: "", category: "", price: "", description: "", image: null });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null); // track which menu is being edited

  useEffect(() => {
    fetchOrders();
    fetchMenu();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMenu = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/menu");
      setMenuItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompleteOrder = async (orderId) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}`, { status: "completed" });
      fetchOrders();
    } catch (err) {
      console.error("Order update error:", err);
    }
  };

  const handleMenuChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setNewMenu({ ...newMenu, image: files[0] });
    } else {
      setNewMenu({ ...newMenu, [name]: value });
    }
  };

  // Upload or Update menu
  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("name", newMenu.name);
      formData.append("category", newMenu.category);
      formData.append("price", newMenu.price);
      formData.append("description", newMenu.description);
      if (newMenu.image) formData.append("image", newMenu.image);

      if (editId) {
        // Update existing menu
        await axios.put(`http://localhost:5000/api/menu/${editId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Menu item updated successfully!");
        setEditId(null);
      } else {
        // Add new menu
        await axios.post("http://localhost:5000/api/menu/add", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Menu item added successfully!");
      }

      setNewMenu({ name: "", category: "", price: "", description: "", image: null });
      fetchMenu();
    } catch (err) {
      setMessage(err.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  const handleMenuDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/menu/${id}`);
      fetchMenu();
    } catch (err) {
      console.error("Delete menu error:", err);
    }
  };

  const handleMenuEdit = (item) => {
    setEditId(item._id);
    setNewMenu({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      image: null, // new image can be uploaded if needed
    });
  };

  const todayRevenue = orders
    .filter(order => {
      const today = new Date();
      const orderDate = new Date(order.createdAt);
      return today.toDateString() === orderDate.toDateString() && order.status === "completed";
    })
    .reduce((acc, order) => acc + order.total, 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Orders Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Orders</h2>
        <p>Total Orders: {orders.length}</p>
        <p>Today's Revenue: ₹{todayRevenue}</p>

        <h3 className="mt-4 font-semibold">Recent Orders</h3>
        <ul className="space-y-2">
          {orders.slice(0, 10).map(order => (
            <li key={order._id} className="p-2 border rounded flex justify-between items-center">
              <div>
                <strong>{order.customerName}</strong> | Table: {order.tableNo} | ₹{order.total} | Status:{" "}
                <span className={order.status === "completed" ? "text-green-600" : "text-red-600"}>{order.status}</span>
              </div>
              {order.status === "pending" && (
                <button
                  onClick={() => handleCompleteOrder(order._id)}
                  className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition"
                >
                  Complete
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Menu Upload / Edit Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">{editId ? "Edit Menu Item" : "Upload Menu Item"}</h2>
        {message && <p className="mb-2 text-green-600">{message}</p>}

        <form onSubmit={handleMenuSubmit} className="space-y-4 mb-4">
          <input type="text" name="name" value={newMenu.name} onChange={handleMenuChange} placeholder="Name" required className="w-full px-4 py-2 border rounded-md"/>
          <input type="text" name="category" value={newMenu.category} onChange={handleMenuChange} placeholder="Category" required className="w-full px-4 py-2 border rounded-md"/>
          <input type="number" name="price" value={newMenu.price} onChange={handleMenuChange} placeholder="Price" required className="w-full px-4 py-2 border rounded-md"/>
          <input type="text" name="description" value={newMenu.description} onChange={handleMenuChange} placeholder="Description" className="w-full px-4 py-2 border rounded-md"/>
          <input type="file" name="image" onChange={handleMenuChange} className="w-full"/>
          <button type="submit" disabled={loading} className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
            {loading ? "Processing..." : editId ? "Update Menu" : "Upload Menu"}
          </button>
        </form>

        {/* Current Menu List */}
        <ul className="space-y-2">
          {menuItems.map(item => (
            <li key={item._id} className="p-2 border rounded flex justify-between items-center">
              <div>
                {item.name} | {item.category} | ₹{item.price}
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleMenuEdit(item)} className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition">
                  Edit
                </button>
                <button onClick={() => handleMenuDelete(item._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminPanel;

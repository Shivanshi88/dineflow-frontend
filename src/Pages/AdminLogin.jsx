import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode"; // ✅ fixed import

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [adminExists, setAdminExists] = useState(true);

  // ✅ API base from .env
  const API_BASE = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/admin/check`);
        console.log("Admin exists check:", res.data);
        setAdminExists(res.data.exists);
      } catch (err) {
        console.error("Check admin error:", err.response?.data || err);
        setAdminExists(true);
      }
    };
    checkAdmin();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/api/admin/login`, formData);
      console.log("Login response:", res.data);

      const token = res.data.token;
      if (!token) {
        setError("No token returned from server");
        setLoading(false);
        return;
      }

      const decoded = jwtDecode(token);
      localStorage.setItem("adminToken", token);
      localStorage.setItem("role", decoded.role);

      if (decoded.role === "admin") {
        alert("Login successful!");
        navigate("/admin");
      } else {
        setError("You are not authorized as admin");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAdmin = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${API_BASE}/api/admin/signup`, {
        name: "Admin",
        email: "admin@example.com",
        password: "adminpassword",
      });
      alert("Admin created successfully! Please login.");
      setAdminExists(true);
    } catch (err) {
      setError(err.response?.data?.message || "Admin creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Admin Login
        </h2>

        {error && <p className="mb-4 text-sm text-red-600 text-center">{error}</p>}

        {!adminExists ? (
          <button
            onClick={handleCreateAdmin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {loading ? "Creating Admin..." : "Create Admin"}
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="admin@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/admin/forgot-password")}
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;

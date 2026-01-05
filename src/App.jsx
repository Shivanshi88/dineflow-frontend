import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import MenuPage from "./Pages/Menu";
import CartPage from "./Pages/Cart";
import AdminPage from "./Pages/Admin";
import AdminLogin from "./Pages/AdminLogin";
import { CartProvider } from "./Context/CartContext";
import AdminForgotPassword from "./Pages/AdminForgotPassword";
import AdminResetPassword from "./Pages/AdminResetPassword";
//Protected Admin Route
const ProtectedAdmin = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Fixed Navbar */}
        <Navbar />

        {/*  Content wrapper to avoid navbar overlap */}
        <div className="pt-16 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedAdmin>
                  <AdminPage />
                </ProtectedAdmin>
              }
            />
            <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
                    <Route path="/admin/reset-password/:token" element={<AdminResetPassword />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

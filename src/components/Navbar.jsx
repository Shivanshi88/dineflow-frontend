import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="DineFlow" className="h-9 w-9 rounded-full" />
          <span className="text-white font-bold text-xl">DineFlow</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white">
          <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
          <NavLink to="/menu" className="hover:text-yellow-400">Menu</NavLink>
         

          {/* Cart Icon */}
          <NavLink to="/cart" className="relative">
            <FaShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">
                {totalItems}
              </span>
            )}
          </NavLink>

          {/* Admin Panel NavLink */}
          <NavLink
            to="/admin-login"
            className="border border-white px-4 py-1.5 rounded-full hover:bg-white hover:text-black transition"
          >
            Admin Login
          </NavLink>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-white">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/90 text-white flex flex-col items-center py-4 space-y-4">
          <NavLink to="/" onClick={() => setMobileOpen(false)} className="hover:text-yellow-400">Home</NavLink>
          <NavLink to="/menu" onClick={() => setMobileOpen(false)} className="hover:text-yellow-400">Menu</NavLink>
          <NavLink to="/cart" onClick={() => setMobileOpen(false)} className="relative hover:text-yellow-400">
            Cart {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full px-1.5">
                {totalItems}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="border border-white px-4 py-1.5 rounded-full hover:bg-white hover:text-black transition"
          >
            Admin Login
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import { Navigate } from "react-router-dom";

const ProtectedAdmin = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  const role = localStorage.getItem("role"); // JWT se store kiya hua role

  if (!token || role !== "admin") {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default ProtectedAdmin;

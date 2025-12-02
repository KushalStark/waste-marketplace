import { Navigate } from "react-router-dom";

export default function ProtectedVendor({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "vendor") {
    return <Navigate to="/login" />;
  }

  return children;
}

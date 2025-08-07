// src/layouts/AdminProtectedLayout.tsx
import { Navigate, Outlet } from "react-router-dom";

export const AdminProtectedLayout = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const token = userInfo?.token;
  const role = userInfo?.role;
  if (!token) return <Navigate to="/Login" />;

  if (role !== "Admin")
    {
    if (role === "Client") return <Navigate to="/Platform" />;
    if (role === "Manager") return <Navigate to="/ManagerPage" />;
    } 
     return <Outlet />;    
};

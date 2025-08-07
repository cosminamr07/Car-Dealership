import { Navigate, Outlet } from "react-router-dom";

export const ManagerProtectedLayout = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const token = userInfo?.token;
  const role = userInfo?.role;
  if (!token) return <Navigate to="/Login" />;

  if (role !== "Manager")
    {
    if (role === "Client") return <Navigate to="/Platform" />;
    if (role === "Admin") return <Navigate to="/AdminPage" />;
    } 
     return <Outlet />;    
};

import { Navigate, Outlet } from "react-router-dom";

export const ClientProtectedLayout = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const token = userInfo?.token;
  const role = userInfo?.role;

  if (!token) return <Navigate to="/Login" />;
  if (role !== "Client") {
    if (role === "Admin") return <Navigate to="/AdminPage" />;
    if (role === "Manager") return <Navigate to="/ManagerPage" />;
  }

  return <Outlet />;
};


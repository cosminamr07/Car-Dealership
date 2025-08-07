// src/router.tsx
import { createBrowserRouter, RouteObject, Navigate } from "react-router-dom";

import Login from "../Pages/login";
import PlatformPage from "../Pages/platform";
import CarPage from "../Pages/car";
import MyOffers from "../Pages/myOffers";
import ManagerPage from "../Pages/manager";
import AdminPage from "../Pages/adminPage";
import AdminUserPage from "../Pages/adminUserPage";
import AdminCarPage from "../Pages/adminCarPage";
import RegisterPage from "../Pages/register";
import { AdminProtectedLayout } from "../Layouts/AdminProtectedLayout";
import { ManagerProtectedLayout } from "../Layouts/ManagerProtectedLayout";
import { ClientProtectedLayout } from "../Layouts/ClientProtectedLayout";
import { CompareWrapper } from "../Wrapper";
import AdminStatistics from "../Pages/adminStatistics";
import CarCompare from "../Components/CarCompare"; 
const routes: RouteObject[] = [
  {
    path: "/Login",
    element: <Login />},
    {
    path: "/Register",
    element: <RegisterPage />,
  },
  {
  path: "/",
  element: <Navigate to="/Login" replace />
},

  {
    element: <CompareWrapper><ClientProtectedLayout /></CompareWrapper>,
    children: [
      { path: "/MyOffers", element: <MyOffers /> },
      { path: "/Platform", element: <PlatformPage /> },
      { path: "/Platform/Car/:idCar", element: <CarPage /> },
      { path: "/CompareCars", element: <CarCompare /> },

    ],
  },
  {
    element: <ManagerProtectedLayout />,
    children: [
      { path: "/ManagerPage", element: <ManagerPage /> },

    ],
  },
  {
    element: <AdminProtectedLayout />,
    children: [
      { path: "/AdminPage", element: <AdminPage /> },
      { path: "/Admin/Users", element: <AdminUserPage /> },
      { path: "/Admin/Cars", element: <AdminCarPage /> },
      { path: "/Admin/Statistics", element: <AdminStatistics /> },

    ],
  }
];

export const router = createBrowserRouter(routes);

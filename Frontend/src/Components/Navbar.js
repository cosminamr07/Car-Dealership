import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useNotificationSocket } from "../Hooks/useNotificationSocket";
import { toast, ToastContainer } from "react-toastify";
import ViewDetails from "../Pages/viewDetails";

import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const role = userInfo.role;

  const [showDetails, setShowDetails] = useState(false);

  useNotificationSocket((msg) => {
    toast.info("" + msg);
  });

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const menuItems = [];

  if (role === "Client") {
    menuItems.push(
      { to: "/Platform", label: "Platformă" },
      { to: "/MyOffers", label: "Ofertele Mele" },
    );
  }
      menuItems.push( { label: "Date Personale", onClick: () => setShowDetails(true) })  // 🔥 nou

  menuItems.push({ label: "Logout", onClick: handleLogout });

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-cyan-600 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
      <NavLink to="/Platform" className="text-3xl font-bold hover:opacity-90">
            🚗 Dealership
          </NavLink>

          <ToastContainer />

    <ul className="flex space-x-6 text-2xl font-semibold">
            {menuItems.map((item, index) => (
              <li key={index}>
                {item.onClick ? (
                  <button
                    onClick={item.onClick}
                    className="hover:opacity-75 transition-all"
                  >
                    {item.label}
                  </button>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      isActive ? "border-b-2 border-white" : "hover:opacity-75"
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {showDetails && <ViewDetails onClose={() => setShowDetails(false)} />}
    </>
  );
};

export default Navbar;

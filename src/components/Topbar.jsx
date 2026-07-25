import React from "react";
import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import "../styles/topbar.css";

const titles = {
  "/dashboard": "Dashboard",
  "/contacts": "Contacts",
  "/categories": "Categories",
  "/favorites": "Favorites",
  "/import-export": "Import / Export",
  "/profile": "Profile",
};

const Topbar = ({ setSidebarOpen }) => {
  const location = useLocation();
  const { user } = React.useContext(AuthContext);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-btn"
          onClick={() => setSidebarOpen((prev) => !prev)}
        >
          <Menu size={22} />
        </button>

        <h1>{titles[location.pathname] || "Contact Manager"}</h1>
      </div>

      <div className="user-info">
        <div className="avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <h4>{user?.name || "User"}</h4>
          <span>{user?.email}</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
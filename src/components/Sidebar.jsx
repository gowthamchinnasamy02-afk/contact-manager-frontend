import React from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

const Sidebar = ({ sidebarOpen }) => {

    const { logout } = useContext(AuthContext);

    const navigate = useNavigate();

    const location = useLocation();


    const links = [
        { name: "Dashboard", path: "/dashboard", icon: "🏠" },
        { name: "Contacts", path: "/contacts", icon: "👥" },
        { name: "Categories", path: "/categories", icon: "📂" },
        { name: "Favorites", path: "/favorites", icon: "⭐" },
        { name: "Import/Export", path: "/import-export", icon: "📥" },
        { name: "Profile", path: "/profile", icon: "👤" }
    ];


    return (

        <aside className={sidebarOpen ? "sidebar" : "sidebar collapsed"}>

            <div className="sidebar-logo">
                <h2>{sidebarOpen ? "📇 Contact Manager" : "📇"}</h2>
            </div>


            <ul className="sidebar-menu">

                {
                    links.map((link)=>(

                        <li key={link.path}>

                            <button
                            className={
                                location.pathname === link.path
                                ? "active"
                                : ""
                            }

                            onClick={()=>navigate(link.path)}
                            >

                                <span>{link.icon}</span>
                                {sidebarOpen && link.name}

                            </button>

                        </li>

                    ))
                }


                <li>

                    <button 
                    className="logout-btn"
                    onClick={logout}
                    >

                        🚪 {sidebarOpen && "Logout"}

                    </button>

                </li>


            </ul>


        </aside>

    );

};


export default Sidebar;
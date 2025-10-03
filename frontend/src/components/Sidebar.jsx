import React from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation(); // to highlight active link

  const links = [
    { to: "/dashboard", label: "📊 Dashboard" },
    { to: "/employees", label: "📈 Employees" },
    { to: "/reports", label: "📄 Reports" },
    { to: "/settings", label: "⚙️ Settings" },
    { to: "/profile", label: "👥 Profile" },
    { to: "/help", label: "❓ Help" },
    { to: "/logout", label: "🚪 Logout" }, 
  ];


  return (
    <>
      <aside
        className={`bg-dark text-white p-3 ${isOpen ? "d-block" : "d-none"} d-lg-block`}
        style={{
          width: "250px",
          minHeight: "100%",
          position: isOpen ? "fixed" : "relative",
          zIndex: 1000,
          top: isOpen ? "56px" : "auto",
        }}
      >
        <nav className="nav flex-column">
          <h5 className="text-white mb-3">Menu</h5>

          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link mb-2 rounded ${
                location.pathname === link.to
                  ? "active bg-primary text-white"
                  : "text-white-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark opacity-50"
          style={{ zIndex: 999, marginTop: "56px" }}
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
}

export default Sidebar;

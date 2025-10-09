import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation(); 
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const links = [
    { to: "/dashboard", label: "📊 Dashboard" },
    {
      label: "Master",
      isSubMenu: true,
      subLinks: [
        { to: "/master/ptoject-types", label: "Project-Types" },
        { to: "/master/technologies", label: "Technologies" }
      ]
    },
    { to: "/employees", label: "📈 Employees" },
    { to: "/roles", label: "📄 Roles" },
    { to: "/settings", label: "⚙️ Settings" },
    { to: "/profile", label: "👥 Profile" },
    { to: "/reports", label: "❓ Reports" },
    { to: "/logout", label: "🚪 Logout" }, 
  ];

   const handleToggleSubMenu = (label) => {
    setOpenSubMenu(openSubMenu === label ? null : label);
  };

  const isLinkActive = (to) => location.pathname.startsWith(to);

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
            <div key={link.label}>
              {link.isSubMenu ? (
                // Parent menu with submenu
                <div 
                  className={`nav-link mb-2 rounded cursor-pointer d-flex justify-content-between align-items-center ${
                    openSubMenu === link.label ? "active bg-primary text-white" : "text-white-50"
                  }`}
                  onClick={() => handleToggleSubMenu(link.label)}
                >
                  {link.label}
                  <span>{openSubMenu === link.label ? '▲' : '▼'}</span>
                </div>
              ) : (
                // Regular link
                <Link
                  to={link.to}
                  className={`nav-link mb-2 rounded ${
                    isLinkActive(link.to) ? "active bg-primary text-white" : "text-white-50"
                  }`}
                >
                  {link.label}
                </Link>
              )}

              {/* Submenu links */}
              {link.isSubMenu && openSubMenu === link.label && (
                <div className="ms-3 ps-2 border-start">
                  {link.subLinks.map((subLink) => (
                    <Link
                      key={subLink.to}
                      to={subLink.to}
                      className={`nav-link mb-1 rounded ${
                        isLinkActive(subLink.to) ? "active bg-primary text-white" : "text-white-50"
                      }`}
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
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
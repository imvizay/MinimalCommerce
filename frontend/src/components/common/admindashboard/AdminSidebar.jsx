
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  CreditCard,
  LogOut,
  Store,
  Menu,
  X,
} from "lucide-react";

import "@assets/css/admindashboard/admin_sidebar.css";
import { useUserContext } from "@contexts/UserContext";

export default function AdminSidebar({ open, setOpen }) {
  const { user, logoutUser } = useUserContext();
  const navigate = useNavigate();

  const adminName = user?.email?.split("@")[0]?.toUpperCase() || "ADMIN";

  const navItems = [
    {
      label: "Dashboard",
      path: "/admindashboard",
      icon: LayoutDashboard,
      end: true,
    },
    {
      label: "Users",
      path: "/admindashboard/users",
      icon: Users,
    },
    {
      label: "Products",
      path: "/admindashboard/products",
      icon: Package,
    },
    {
      label: "Payments",
      path: "/admindashboard/payments",
      icon: CreditCard,
    },
  ];

  const closeMenu = () => setOpen(false);

  const Brand = () => (
    <button
      className="admin-sidebar-brand"
      onClick={() => {
        navigate("/");
        closeMenu();
      }}
      aria-label="Go to storefront"
    >
      <span className="admin-brand-icon">
        <Store size={19} strokeWidth={1.8} />
      </span>

      <span className="admin-brand-name">
        Minimal<span>Commerce</span>
      </span>
    </button>
  );

  const Navigation = () => (
    <nav className="admin-sidebar-nav">
      {navItems.map(({ label, path, icon: Icon, end }) => (
        <NavLink
          key={path}
          to={path}
          end={end}
          title={label}
          className={({ isActive }) =>
            `admin-sidebar-link ${isActive ? "active" : ""}`
          }
          onClick={closeMenu}
        >
          <Icon size={18} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  const Profile = () => (
    <div className="admin-profile">
      <div className="admin-avatar">
        {adminName.charAt(0)}
      </div>

      <div className="admin-profile-details">
        <span className="admin-profile-name">{adminName}</span>
        <span className="admin-profile-role">Administrator</span>
      </div>
    </div>
  );

  const LogoutButton = () => (
    <button
      className="admin-logout-btn"
      onClick={logoutUser}
      title="Sign out"
    >
      <LogOut size={17} strokeWidth={1.8} />
      <span>Sign out</span>
    </button>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="admin-sidebar">
        <div>
          <div className="admin-sidebar-header">
            <Brand />
          </div>

          <div className="admin-sidebar-section">
            <span className="admin-sidebar-label">WORKSPACE</span>
            <Navigation />
          </div>
        </div>

        <div className="admin-sidebar-bottom">
          <Profile />
          <LogoutButton />
        </div>
      </aside>

      {/* Tablet and mobile top navbar */}
      <header className="admin-top-navbar">
        <div className="admin-top-navbar-main">
          <Brand />

          {/* Visible on medium screens */}
          <div className="admin-top-navigation">
            <Navigation />
          </div>

          {/* Visible on small screens */}
          <div className="admin-mobile-actions">
            <button
              className="admin-mobile-menu-btn"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="admin-mobile-navigation"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          <div className="admin-top-profile">
            <Profile />
            <LogoutButton />
          </div>
        </div>

        {/* Small screen navigation dropdown */}
        <div
          id="admin-mobile-navigation"
          className={`admin-mobile-navigation ${open ? "show" : ""}`}
          aria-hidden={!open}
        >
          <span className="admin-sidebar-label">WORKSPACE</span>
          <Navigation />

          <div className="admin-mobile-profile">
            <Profile />
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="admin-mobile-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}

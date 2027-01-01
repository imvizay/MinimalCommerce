
import "@/assets/css/components/navbar.css";

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  ShoppingBag,
  UserRound,
  LayoutDashboard,
  Package,
  LogOut,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import { useCart } from "@contexts/CartContext";
import { useUserContext } from "../../contexts/UserContext";

function Navbar() {
  const { user, logoutUser } = useUserContext();
  const { totalCartItems } = useCart();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dropdownRef = useRef(null);

  const username = user?.email?.split("@")[0] || "Account";
  const avatarLetter = user?.email?.charAt(0).toUpperCase() || "U";

  const dashboardPath = user?.is_superuser
    ? "/admindashboard"
    : "/userdashboard";

  const closeDropdown = () => setIsDropdownOpen(false);
  const closeDrawer = () => setIsDrawerOpen(false);

  const handleLogout = () => {
    closeDropdown();
    closeDrawer();
    logoutUser();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsDrawerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  const drawerLink = (to, Icon, label) => (
    <Link to={to} className="drawerLink" onClick={closeDrawer}>
      <span className="drawerLinkIcon">
        <Icon size={19} strokeWidth={1.7} />
      </span>
      <span>{label}</span>
      <ArrowUpRight className="drawerLinkArrow" size={16} />
    </Link>
  );

  return (
    <header className="siteHeader">
      <nav className="navbar" aria-label="Main navigation">

        {/* BRAND */}
        <Link
          to="/"
          className="navbarBrand"
          aria-label="MinimalCommerce home"
        >
          <span className="brandMark">M</span>
          <span className="brandName">
            MinimalCommerce<span>.</span>
          </span>
        </Link>

        {/* DESKTOP ACTIONS */}
        <div className="navbarActions">

          <Link
            to="/cart"
            className="navbarAction"
            aria-label={`Shopping cart, ${totalCartItems} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.7} />

            {totalCartItems > 0 && (
              <span className="navbarBadge">
                {totalCartItems > 99 ? "99+" : totalCartItems}
              </span>
            )}
          </Link>

          <Link
            to="/notifications"
            className="navbarAction"
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.7} />
          </Link>

          {user ? (
            <div className="accountWrapper" ref={dropdownRef}>
              <button
                type="button"
                className={`accountTrigger ${isDropdownOpen ? "isActive" : ""
                  }`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
                aria-haspopup="menu"
              >
                <span className="userAvatar">{avatarLetter}</span>
                <span className="accountName">{username}</span>

                <ChevronDown
                  size={15}
                  className={`dropdownChevron ${isDropdownOpen ? "rotate" : ""
                    }`}
                />
              </button>

              {isDropdownOpen && (
                <div className="accountDropdown" role="menu">

                  <div className="dropdownHeader">
                    <span className="dropdownAvatar">{avatarLetter}</span>

                    <div className="dropdownUserInfo">
                      <p className="dropdownUsername">{username}</p>
                      <span className="dropdownEmail">{user.email}</span>
                    </div>
                  </div>

                  <div className="dropdownDivider" />

                  <div className="dropdownLinks">
                    <Link
                      to={dashboardPath}
                      className="dropdownLink"
                      role="menuitem"
                      onClick={closeDropdown}
                    >
                      <LayoutDashboard size={17} />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      to="/my-orders"
                      className="dropdownLink"
                      role="menuitem"
                      onClick={closeDropdown}
                    >
                      <Package size={17} />
                      <span>My Orders</span>
                    </Link>

                    <Link
                      to="/cart"
                      className="dropdownLink"
                      role="menuitem"
                      onClick={closeDropdown}
                    >
                      <ShoppingBag size={17} />
                      <span>Shopping Cart</span>
                    </Link>

                    <Link
                      to="/notifications"
                      className="dropdownLink"
                      role="menuitem"
                      onClick={closeDropdown}
                    >
                      <Bell size={17} />
                      <span>Notifications</span>
                    </Link>
                  </div>

                  <div className="dropdownDivider" />

                  <button
                    type="button"
                    className="dropdownLogout"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="navbarLogin">
              <UserRound size={17} />
              <span>Sign In</span>
            </Link>
          )}
        </div>

        {/* MOBILE ACTIONS */}
        <div className="mobileNavbarActions">
          <Link
            to="/cart"
            className="navbarAction"
            aria-label={`Shopping cart, ${totalCartItems} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.7} />

            {totalCartItems > 0 && (
              <span className="navbarBadge">
                {totalCartItems > 99 ? "99+" : totalCartItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="mobileMenuButton"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
          >
            <Menu size={23} strokeWidth={1.7} />
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div
        className={`drawerOverlay ${isDrawerOpen ? "isVisible" : ""}`}
        onClick={closeDrawer}
        aria-hidden={!isDrawerOpen}
      >
        <aside
          className={`mobileDrawer ${isDrawerOpen ? "isOpen" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="drawerHeader">
            <Link
              to="/"
              className="navbarBrand drawerBrand"
              onClick={closeDrawer}
            >
              <span className="brandMark">M</span>
              <span className="brandName">
                MinimalCommerce<span>.</span>
              </span>
            </Link>

            <button
              type="button"
              className="drawerCloseButton"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
            >
              <X size={21} />
            </button>
          </div>

          <div className="drawerContent">

            {user ? (
              <div className="drawerUser">
                <span className="drawerUserAvatar">{avatarLetter}</span>
                <div>
                  <p>{username}</p>
                  <span>{user.email}</span>
                </div>
              </div>
            ) : (
              <div className="drawerWelcome">
                <span>WELCOME TO</span>
                <h2>MinimalCommerce.</h2>
                <p>Discover a simpler way to shop.</p>
              </div>
            )}

            <div className="drawerSectionLabel">YOUR SPACE</div>

            {user && (
              <>
                {drawerLink(dashboardPath, LayoutDashboard, "Dashboard")}
                {drawerLink("/my-orders", Package, "My Orders")}
              </>
            )}

            {drawerLink("/cart", ShoppingBag, "Shopping Cart")}
            {drawerLink("/notifications", Bell, "Notifications")}

            <div className="drawerDivider" />

            <div className="drawerSectionLabel">ACCOUNT</div>

            {user ? (
              <button
                type="button"
                className="drawerLogout"
                onClick={handleLogout}
              >
                <LogOut size={19} />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="drawerLogin"
                onClick={closeDrawer}
              >
                <UserRound size={19} />
                <span>Sign In to Your Account</span>
                <ArrowUpRight size={17} />
              </Link>
            )}
          </div>

          <div className="drawerFooter">
            <span>LESS, BUT BETTER.</span>
            <span>© {new Date().getFullYear()} MinimalCommerce</span>
          </div>
        </aside>
      </div>
    </header>
  );
}

export default Navbar;

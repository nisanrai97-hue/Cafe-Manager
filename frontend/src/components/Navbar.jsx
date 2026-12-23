
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiCoffee,
  FiMenu,
  FiX,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isOwner =
    user?.role === "owner" || user?.role === "admin";

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive
        ? "font-semibold text-[#252522]"
        : "text-[#77786f] hover:text-[#252522]"
    }`;

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  // NAVIGATION LINKS
  const renderNavigation = () => {
    if (isLoggedIn && isOwner) {
      return (
        <>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/owner-dashboard"
            onClick={closeMenu}
            className={navLinkClass}
          >
            My Cafes
          </NavLink>

          <NavLink
            to="/add-cafe"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Add Cafe
          </NavLink>

          <NavLink
            to="/cafes"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Explore Cafes
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={navLinkClass}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Contact
          </NavLink>
        </>
      );
    }

    return (
      <>
        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className={navLinkClass}
        >
          Home
        </NavLink>

        <NavLink
          to="/cafes"
          onClick={closeMenu}
          className={navLinkClass}
        >
          Cafes
        </NavLink>

        <NavLink
          to="/about"
          onClick={closeMenu}
          className={navLinkClass}
        >
          About Us
        </NavLink>

        <NavLink
          to="/contact"
          onClick={closeMenu}
          className={navLinkClass}
        >
          Contact
        </NavLink>

        {isLoggedIn && (
          <NavLink
            to="/favorites"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Favorites
          </NavLink>
        )}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#e8e8e2] bg-white">
      <nav className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8">

        {/* BRAND */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center bg-[#252522] text-white">
            <FiCoffee size={21} />
          </div>

          <div>
            <span className="block text-[17px] font-semibold tracking-tight text-[#252522]">
              Cafe Manager
            </span>

            <span className="block text-[10px] uppercase tracking-[0.15em] text-[#92938b]">
              Good coffee. Good moments.
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          {renderNavigation()}
        </div>

        {/* DESKTOP ACCOUNT ACTIONS */}
        <div className="hidden items-center gap-4 md:flex">
          {isLoggedIn ? (
            <>
              <span className="max-w-[130px] truncate text-sm text-[#77786f]">
                {user?.name || "Account"}
              </span>

              <button
                onClick={logout}
                className="border border-[#deded7] px-4 py-2.5 text-sm font-medium text-[#252522] transition hover:border-[#252522] hover:bg-[#252522] hover:text-white"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-[#55564f] transition hover:text-black"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="bg-[#252522] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#41423d]"
              >
                Create account
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-[#252522] md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <FiX size={24} />
          ) : (
            <FiMenu size={24} />
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e8e8e2] bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            {renderNavigation()}

            <div className="border-t border-[#e8e8e2] pt-4">
              {isLoggedIn ? (
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm text-[#77786f]">
                    {user?.name || "Account"}
                  </span>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm font-medium text-[#252522]"
                  >
                    <FiLogOut />
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-5">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="text-sm font-medium text-[#55564f]"
                  >
                    Sign in
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="bg-[#252522] px-4 py-2.5 text-sm text-white"
                  >
                    Create account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

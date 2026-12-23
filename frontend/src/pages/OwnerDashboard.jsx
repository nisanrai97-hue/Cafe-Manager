
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCoffee,
  FiHome,
  FiPlus,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import MyCafes from "../components/MyCafes";

const OwnerDashboard = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#252522]">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col
          bg-[#242522] text-white transition-transform duration-300
          md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* BRAND */}
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">

          <Link
            to="/owner-dashboard"
            onClick={closeSidebar}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8e5dc] text-[#242522]">
              <FiCoffee size={21} />
            </div>

            <div>
              <h1 className="text-[17px] font-semibold tracking-tight">
                Cafe Manager
              </h1>

              <p className="mt-0.5 text-[11px] tracking-[0.15em] text-[#a5a69f]">
                OWNER SPACE
              </p>
            </div>
          </Link>

          <button
            onClick={closeSidebar}
            className="text-[#a5a69f] md:hidden"
            aria-label="Close menu"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 px-4 py-7">

          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#85877f]">
            Workspace
          </p>

          <nav className="space-y-2">

            <Link
              to="/owner-dashboard"
              onClick={closeSidebar}
              className="flex items-center gap-3 rounded-md bg-[#e8e5dc] px-3 py-3 text-[13px] font-semibold text-[#242522]"
            >
              <FiHome size={18} />
              My Cafes
            </Link>

            <Link
              to="/manage-menu"
              onClick={closeSidebar}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-[13px] text-[#c4c5be] transition hover:bg-white/10 hover:text-white"
            >
              <FiCoffee size={18} />
              Add Product
            </Link>

            <Link
              to="/add-product"
              onClick={closeSidebar}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-[13px] text-[#c4c5be] transition hover:bg-white/10 hover:text-white"
            >
              <FiPlus size={18} />
              Manage Menu

            </Link>

            <Link
              to="/cafes"
              onClick={closeSidebar}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-[13px] text-[#c4c5be] transition hover:bg-white/10 hover:text-white"
            >
              <FiExternalLink size={18} />
              Explore Cafes
            </Link>



          </nav>
        </div>

        {/* OWNER PROFILE */}
        <div className="border-t border-white/10 p-4">

          <div className="mb-4 flex items-center gap-3 px-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d8d5cb] text-sm font-semibold text-[#242522]">
              {user?.name?.charAt(0)?.toUpperCase() || "O"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {user?.name || "Cafe Owner"}
              </p>

              <p className="text-[11px] text-[#999b93]">
                Owner account
              </p>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-[#c4c5be] transition hover:bg-white/10 hover:text-white"
          >
            <FiLogOut size={17} />
            Sign out
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen md:ml-[250px]">

        {/* TOP BAR */}
        <header className="flex h-[82px] items-center justify-between border-b border-[#e5e5df] bg-white px-5 sm:px-8">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#55564f] md:hidden"
              aria-label="Open menu"
            >
              <FiMenu size={23} />
            </button>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#898a82]">
                Cafe Manager / Owner
              </p>

              <h2 className="mt-1 text-lg font-semibold tracking-tight">
                My Cafes
              </h2>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">
                {user?.name || "Cafe Owner"}
              </p>

              <p className="text-[11px] text-[#898a82]">
                Owner account
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5df] bg-[#f5f5f2] text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "O"}
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10">

          {/* PAGE INTRO */}
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-[#98714e]">
                Your business
              </p>

              <h1 className="text-[27px] font-semibold tracking-tight sm:text-[32px]">
                Welcome back, {user?.name || "Owner"}.
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-6 text-[#77786f]">
                Manage your cafe listings, keep their information
                up to date, and add new places to your collection.
              </p>
            </div>

            <Link
              to="/add-cafe"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#292a26] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#41423d]"
            >
              <FiPlus size={17} />
              Add New Cafe
            </Link>

          </section>

          {/* MY CAFES */}
          <MyCafes />

          {/* FOOTER */}
          <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-[#e5e5df] pt-5 text-[11px] text-[#999a92] sm:flex-row">
            <p>Cafe Manager · Cafe Management System</p>
            <p>Owner workspace</p>
          </footer>

        </div>
      </main>
    </div>
  );
};

export default OwnerDashboard;

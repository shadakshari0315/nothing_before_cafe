
import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-4 shadow-md md:px-12">

      {/* LOGO */}

      <NavLink to="/" className="flex items-center gap-2">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6b352b] text-2xl text-white">
          🍦
        </div>

        <div>
          <h1 className="text-3xl font-black text-[#6b352b]">
            NBC
          </h1>

          <p className="text-[10px] font-bold tracking-[2px]">
            NOTHING BEFORE CAFÉ
          </p>
        </div>

      </NavLink>


      {/* NAVIGATION LINKS */}

      <div className="hidden items-center gap-8 font-semibold md:flex">

        <NavLink to="/" className={({ isActive }) =>
          isActive ? "text-[#a34e40]" : "hover:text-[#a34e40]"
        }>
          Home
        </NavLink>

        <NavLink to="/flavours" className={({ isActive }) =>
          isActive ? "text-[#a34e40]" : "hover:text-[#a34e40]"
        }>
          Flavours
        </NavLink>

        <NavLink to="/about" className={({ isActive }) =>
          isActive ? "text-[#a34e40]" : "hover:text-[#a34e40]"
        }>
          About Us
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) =>
          isActive ? "text-[#a34e40]" : "hover:text-[#a34e40]"
        }>
          Contact
        </NavLink>

      </div>


      {/* LOGIN AND SHOP */}

      <div className="flex items-center gap-3">

        <NavLink
          to="/login"
          className="rounded-full border-2 border-[#6b352b] px-5 py-3 font-bold text-[#6b352b] transition hover:bg-[#f9e8df]"
        >
          Login
        </NavLink>

        <NavLink
          to="/flavours"
          className="rounded-full bg-[#6b352b] px-5 py-3 font-bold text-white transition hover:bg-[#a34e40]"
        >
          🛒 Shop Now
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;

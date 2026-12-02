
import React, { useEffect, useState, useRef } from "react";
import {
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser") || "null")
  );

  // HIDDEN ADMIN LOGIN CLICK COUNTER

  const clickCount = useRef(0);
  const lastClickTime = useRef(0);

  function handleLogoClick() {

    const currentTime = Date.now();

    // Reset counter if clicks are too slow

    if (currentTime - lastClickTime.current > 1500) {
      clickCount.current = 0;
    }

    clickCount.current++;
    lastClickTime.current = currentTime;

    // Open admin login after 5 clicks

    if (clickCount.current === 5) {

      clickCount.current = 0;

      navigate("/admin/login");

    }

  }

  // UPDATE NAVBAR AFTER LOGIN / LOGOUT

  useEffect(() => {

    setIsLoggedIn(
      localStorage.getItem("isLoggedIn") === "true"
    );

    setCurrentUser(
      JSON.parse(localStorage.getItem("currentUser") || "null")
    );

  }, [location.pathname]);

  // LOGOUT FUNCTION

  function handleLogout() {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    setIsLoggedIn(false);
    setCurrentUser(null);

    navigate("/");

  }

  // NAVIGATION LINK STYLE

  const navStyle = ({ isActive }) =>
    isActive
      ? "font-bold text-[#a34e40]"
      : "font-semibold transition hover:text-[#a34e40]";

  return (

    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4 shadow-md md:px-12">

      {/* LOGO - CLICK 5 TIMES FOR ADMIN LOGIN */}

      <div
        onClick={handleLogoClick}
        className="flex cursor-pointer items-center gap-2 select-none"
        title="NBC"
      >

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

      </div>

      {/* NAVIGATION LINKS */}

      <div className="hidden items-center gap-8 font-semibold md:flex">

        <NavLink to="/" className={navStyle}>
          Home
        </NavLink>

        <NavLink to="/flavours" className={navStyle}>
          Flavours
        </NavLink>

        {/* <NavLink to="/about" className={navStyle}>
          About Us
        </NavLink> */}

        {isLoggedIn && (

          <NavLink to="/my-orders" className={navStyle}>
            My Orders
          </NavLink>

        )}

      </div>

      {/* LOGIN / LOGOUT AND SHOP */}

      <div className="flex items-center gap-3">

        {isLoggedIn ? (

          <>

            {/* CUSTOMER NAME */}

            <span className="hidden font-bold text-[#6b352b] lg:block">
              Hi, {currentUser?.name}
            </span>

            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="rounded-full border-2 border-[#6b352b] px-5 py-3 font-bold text-[#6b352b] transition hover:bg-[#f9e8df]"
            >
              Logout
            </button>

          </>

        ) : (

          /* LOGIN */

          <NavLink
            to="/login"
            className="rounded-full border-2 border-[#6b352b] px-5 py-3 font-bold text-[#6b352b] transition hover:bg-[#f9e8df]"
          >
            Login
          </NavLink>

        )}

        {/* SHOP NOW */}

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

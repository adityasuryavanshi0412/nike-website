import React, { useState } from "react";
import { otherImg } from "../assets/images";
import { NavLink, Outlet } from "react-router-dom";

const Navbar = () => {
  const [menu, setmenu] = useState(false);

  const linkClass = ({ isActive }) => `${isActive && "text-red-600 font-bold"}`;

  return (
    <div>
      <div className="p-3 flex justify-between items-center border-b-2 border-gray-400">
        <div className="">
          <img
            className="h-8 hover:scale-110 transition-all"
            src={otherImg.NikeLogo}
            alt="nike logo"
          />
        </div>
        <div className="md:hidden relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide hover:scale-110 active:scale-100 transition-all lucide-menu-icon lucide-menu"
            onClick={() => setmenu(!menu)}
          >
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
          {menu && (
            <ul className="absolute text-xl z-10 bg-gray-300 flex flex-col gap-2 p-4 mt-2 items-center">
              <li>
                <NavLink className={linkClass} to="/">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/about">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/location">
                  Location
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/contact">
                  Contact
                </NavLink>
              </li>
            </ul>
          )}
        </div>
        <ul className="md:flex text-2xl gap-4 hidden">
          <li>
            <NavLink className={linkClass} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/about">
              About
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/location">
              Location
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/contact">
              Contact
            </NavLink>
          </li>
        </ul>
        <div>
          <button className="py-1 px-4 rounded-sm bg-red-600 text-white cursor-pointer active:scale-100 hover:scale-110 transition-all">
            Login
          </button>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default Navbar;

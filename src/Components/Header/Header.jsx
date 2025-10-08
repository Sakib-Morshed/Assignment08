import React from "react";
import { NavLink } from "react-router";
import "/assets/logo.png";
import { FaGithub } from "react-icons/fa";

const Header = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-7">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <NavLink to="/" className="font-semibold">
              Home
            </NavLink>

            <NavLink to="/Apps" className="font-semibold">
              Apps
            </NavLink>
            <NavLink to="/Installation" className="font-semibold">
              Installation
            </NavLink>
          </ul>
        </div>
        <div className="flex gap-1">
          <img
            src="/public/assets/logo.png"
            className="w-[30px] h-[25px]"
            alt=""
          />
          <NavLink to="/" className="font-semibold text-xl text-[#632EE3]">
            HERO.IO
          </NavLink>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <NavLink to="/" className="ml-1.5 font-semibold">
            Home
          </NavLink>

          <NavLink to="/Apps" className="ml-4.5 font-semibold">
            Apps
          </NavLink>
          <NavLink to="/Installation" className="ml-4.5 font-semibold">
            Installation
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end ">
        <NavLink
          to="https://github.com/Sakib-Morshed"
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-[white]"
        >
          <span>
            <FaGithub />
          </span>
          Contribute
        </NavLink>
      </div>
    </div>
  );
};

export default Header;

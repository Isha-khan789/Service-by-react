import React, { useState } from "react";
import { FaQuestion } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  const [open, setisopen] = useState(false);
  return (
    <nav className=" text-white font-nixie px-6 py-4 fixed top-0 left-0 z-50 w-full flex  items-center justify-between ">
      <div className="flex items-center justify-center  gap-30">
        <h1 className="text-2xl font-extrabold">ROGE</h1>

        <ul className="flex gap-6 text-md text-white">
          <li className="relative">
            <div
              className="hover:text-slate-300 cursor-pointer"
              onClick={() => setisopen(!open)}
            >
              Programs
            </div>
            {open && (
              <ul className="absolute left-0 mt-2 bg-white text-black rounded-md shadow-md  p-2">
                <li className="p-2 hover:bg-gray-200 cursor-pointer whitespace-nowrap">
                  GTM & Sales Acceleration
                </li>
                <li className="p-2 hover:bg-gray-200 cursor-pointer whitespace-nowrap">
                  Territory-Base Estimation
                </li>
              </ul>
            )}
          </li>
          <li className="hover:text-slate-300 cursor-pointer">Plans</li>
          <li className="hover:text-slate-300 cursor-pointer">Careers</li>
        </ul>
      </div>
      <div className="flex  gap-9 justify-between items-center">
        <h3 className="hover:text-slate-300 cursor-pointer  ">
          <FaQuestion className="w-6 h-6" />
        </h3>

        <button className="h-7 w-6 hover:text-slate-300 cursor-pointer">
          <FaUser />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState } from "react";
import { FaQuestion } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Headerr = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full  top-0 left-0 z-50 bg-white ">
      <div className="w-full flex justify-center px-4">
        <div className="w-full max-w-7xl flex items-center justify-between py-4">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-10">
            <h1 className="text-2xl font-extrabold text-primary">ROGE</h1>

            <ul className="hidden md:flex gap-6 text-md text-primary">
              <li className="relative">
                <div
                  className="hover:text-slate-300 cursor-pointer"
                  onClick={() => setOpen(!open)}
                >
                  Programs
                </div>

                {open && (
                  <ul className="absolute left-0 mt-2 bg-white text-black rounded-md shadow-md p-2">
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

              <li>
                <Link
                  to="/career"
                  className="hover:text-slate-300 cursor-pointer"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex gap-6 items-center text-primary">
            <FaQuestion className="w-6 h-6 cursor-pointer hover:text-slate-300" />

            <Link to="/Login" className="cursor-pointer hover:text-slate-300">
              <FaUser className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Headerr;

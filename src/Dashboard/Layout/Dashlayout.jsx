import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footerr from "./Footerr";

const Dashlayoutt = () => {
  return (
    <div className="flex  bg-gray-100">
      {/* Sidebar */}
      <Navbar />

      {/* Main Content + Footer Wrapper */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>

        {/* Footer pushed to bottom */}
        <Footerr />
      </div>
    </div>
  );
};

export default Dashlayoutt;

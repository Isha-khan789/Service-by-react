import clutch from "../assets/clutch.webp";
import upwork from "../assets/upwork.png";
import google from "../assets/google.png";
import fiver from "../assets/fiver.png";

import { BsFillPlayFill } from "react-icons/bs";
import { HiArrowCircleRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const Work = () => {
  const logos = [upwork, google, fiver, clutch, upwork, google, fiver, clutch];

  return (
    <div className="bg-white">
      {/* ===== LOGO SCROLL ROW ===== */}

      <div className="max-w-2xl mx-auto overflow-hidden px-4">
        <div className="flex animate-scroll space-x-16 no-scrollbar whitespace-nowrap">
          {logos.concat(logos).map((logo, index) => (
            <img
              src={logo}
              key={index}
              alt="logo"
              className="h-10 object-contain w-20 inline-block"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

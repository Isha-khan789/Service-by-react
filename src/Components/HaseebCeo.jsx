import React from "react";
import pic from "../assets/bg_pic.png";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

const HaseebCeo = () => {
  return (
    <section className="relative h-screen w-full  overflow-hidden">
      <img
        src={pic}
        alt="Haseeb"
        className="w-full h-full object-cover object-top-right "
      />

      <div className="absolute inset-0 bg-black/30"></div>

      <div className="absolute inset-0 mt-38 items-center px-16">
        <div>
          <h1 className="text-6xl font-bold text-white">WHO AM I?</h1>
          <p className="mt-4 text-white text-4xl">
            I am Haseeb Khan, helping founders in revenue generation
          </p>
          <p className="text-base text-gray-200 max-w-3xl">
            <br /> I’m a Top-Rated Plus freelancer based in Pakistan and I’ve
            been doing sales & business development for years. I help companies
            in building foundation of revenue and and proven scalable methods.
            I’m passionate about helping businesses grow smarter, faster, and
            more efficiently. If your goal is scalable revenue and a solid
            business foundation, I’m here to make it happen.
          </p>
        </div>
        <div className="flex  gap-3 ">
          <button className="mt-3 text-white ">
            <a
              className="w-9 h-9 flex items-center justify-center rounded-full border-2 hover:bg-[#C13584] border-white "
              // href="https://www.instagram.com/howlance.pk?igsh=aDEzbHJ0YnRwZTI="
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="cursor-pointer hover:text-white w-6 h-6 " />
            </a>
          </button>
          <button className="text-white mt-3">
            <a
              className="w-9 h-9 flex items-center justify-center rounded-full border-2 hover:bg-[#0077B5] border-white"
              // href=" https://www.linkedin.com/company/howlance/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn className="cursor-pointer hover:text-white w-6 h-6 " />
            </a>
          </button>
          <button className="text-white mt-3">
            <a
              className="w-9 h-9 flex items-center justify-center rounded-full border-2 hover:bg-[#1877F2] border-white"
              // href=" https://www.facebook.com/howlance.official/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="cursor-pointer hover:text-white w-6 h-6 " />
            </a>
          </button>
          <button className="text-white mt-3">
            <a
              className="w-9 h-9 flex items-center justify-center rounded-full border-2 hover:bg-[#25D366] border-white"
              // href=" https://www.facebook.com/howlance.official/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="w-6 h-6" />
            </a>
          </button>
          <button className="text-white mt-3">
            <a
              className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-white hover:bg-[#D93025] transition-colors duration-300"
              // href=" https://www.facebook.com/howlance.official/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoGmail className="w-6 h-6" />
            </a>
          </button>
        </div>
        <hr className="mt-5 text-white/50 max-w-3xl" />
      </div>
    </section>
  );
};

export default HaseebCeo;

import React from "react";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { CiVideoOn } from "react-icons/ci";
import pic from "../assets/bg.png";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";

const WhoAm = () => {
  return (
    <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.7 }}
        className="flex flex-col items-center  gap-4"
      >
        <img
          src={pic}
          alt="Haseeb Khan"
          className="w-70 h-100 rounded-lg shadow-md"
        />

        <p className="font-semibold flex justify-center items-center text-gray-800 mt-2">
          Chief Executive Officer
        </p>

        <div className="flex gap-4 text-primary justify-center items-center text-xl">
          <FaLinkedin className="cursor-pointer hover:scale-110 transition" />
          <FaInstagram className="cursor-pointer hover:scale-110 transition" />
          <MdEmail className="cursor-pointer hover:scale-110 transition" />
          <FaFacebook className="cursor-pointer hover:scale-110 transition" />
          <FaWhatsapp className="cursor-pointer hover:scale-110 transition" />
        </div>
      </motion.div>

      {/* RIGHT CONTENT */}
      <motion.div
        variants={fadeIn("left", 0.2)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.7 }}
        className="flex flex-col gap-4"
      >
        <h3 className="text-primary text-xl font-lora tracking-wider font-lora">
          WHO AM I?
        </h3>

        <h2 className="text-3xl font-bold text-gray-600 font-lora">
          I am Haseeb Khan, helping founders in revenue generation
        </h2>

        <p className="text-black leading-relaxed font-nixie">
          I’m a Top-Rated Plus freelancer based in Pakistan and I’ve been doing
          sales & business development for years. I help companies in building a
          foundation of revenue and proven scalable methods.
        </p>

        <p className="text-black leading-relaxed font-nixie">
          I’m passionate about helping businesses grow smarter, faster, and more
          efficiently. If your goal is scalable revenue and a solid business
          foundation, I’m here to make it happen.
        </p>

        <div className="h-0.5 bg-primary w-full my-6"></div>

        <div className="flex items-center gap-6">
          <div className="flex items-center  gap-2">
            <div className=" flex rounded-full w-13 h-13 hover:text-white  border border-primary items-center justify-center hover:bg-primary  ">
              <CiVideoOn className="w-7 h-7  cursor-pointer hover:text-white" />
            </div>
            <p className="font-lora text-primary text-md">Watch Reviews</p>
          </div>

          <button
            className="rounded-full 
  bg-linear-to-l from-black to-primary 
  text-white 
  hover:bg-white 
  hover:text-transparent hover:bg-clip-text hover:bg-linear-to-l hover:from-black hover:to-primary
  cursor-pointer 
  border border-primary 
  font-lora px-9 py-3 
  transition-all"
          >
            Book Call
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default WhoAm;

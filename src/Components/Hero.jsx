import React from "react";
import pic from "../assets/one_pic.png";
import { CiVideoOn } from "react-icons/ci";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";

const Hero = () => {
  return (
    <section className="w-full bg-white">
      {/* OUTER WRAPPER — only background */}
      <div className="w-full flex justify-center px-4">
        {/* CENTERED CONTAINER — your real layout */}
        <div className="w-full max-w-7xl min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-10 py-16">
          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeIn("fade", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.3 }}
            className="w-full"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-nixie leading-tight">
              All you need is the right strategy. But flawless execution now and
              then makes all the difference.
            </h2>

            <div className="flex flex-wrap items-center mt-8 gap-6">
              <button
                className="
                rounded-full 
                bg-linear-to-l from-black to-primary 
                text-white 
                hover:bg-white 
                hover:text-transparent hover:bg-clip-text hover:bg-linear-to-l hover:from-black hover:to-primary
                cursor-pointer 
                border border-primary 
                font-lora px-6 py-3 
                transition-all
              "
              >
                Get Free Proposal
              </button>

              <div className="flex items-center gap-3">
                <div
                  className="
                  flex rounded-full w-12 h-12 
                  border border-primary 
                  items-center justify-center 
                  hover:bg-primary hover:text-white
                  transition-all
                "
                >
                  <CiVideoOn className="w-6 h-6 cursor-pointer" />
                </div>
                <p className="font-lora text-primary text-sm md:text-base">
                  Watch Reviews
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            variants={fadeIn("fade", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.3 }}
            className="w-full flex justify-center"
          >
            <img
              src={pic}
              className="w-full max-w-md md:max-w-lg lg:max-w-xl transform scale-x-[-1]"
              alt="Hero"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

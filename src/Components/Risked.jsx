import React from "react";
import { TiTick } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";
const Risked = () => {
  return (
    <motion.div
      variants={fadeIn("fade", 0.2)}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: false, amount: 0.7 }}
      className="flex  flex-col p-5 items-center justify-center"
    >
      <h2 className="text-3xl text-primary font-lora ">De-Risked Model</h2>
      <div className="flex gap-13 mt-9">
        <div className="rounded-2xl p-9 w-70 h-60 border-2 border-primary flex flex-col items-center justify-center text-center">
          <div className="items-center justify-center flex flex-col">
            <RxCross2 className="w-12 h-12 text-red-500" />
            <h3 className="font-lora">Other Agencies</h3>
          </div>
          <p className="mt-7 font-nixie">
            Long term upfront contracts, no way to de-risk investment.
          </p>
        </div>
        <div className="rounded-2xl p-9 w-70 h-60 border-2 border-primary flex flex-col items-center justify-center text-center">
          <div className="items-center justify-center flex flex-col">
            <TiTick className=" text-green-500" size={60} />
            <h3 className="font-lora">Our Model</h3>
          </div>

          <p className="mt-7 font-nixie ">
            First month is a pilot with terms to de-risk your investment.
          </p>
        </div>
      </div>
      <div className="mt-9">
        <button
          className=" rounded-full 
  bg-linear-to-l from-black to-primary 
  text-white 
  hover:bg-white 
  hover:text-transparent hover:bg-clip-text hover:bg-linear-to-l hover:from-black hover:to-primary
  cursor-pointer 
  border border-primary 
  font-lora px-7 py-3 
  transition-all"
        >
          Let’s Schedule Call{" "}
        </button>
      </div>
    </motion.div>
  );
};

export default Risked;

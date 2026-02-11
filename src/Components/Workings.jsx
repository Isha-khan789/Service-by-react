import React from "react";
import pic from "../assets/Globel.svg";
import { HiArrowCircleRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";

const Workings = () => {
  return (
    <section className="w-full bg-white">
      {/* OUTER WRAPPER — only background */}
      <div className="w-full flex justify-center px-4 py-16">
        {/* CENTERED CONTAINER — real layout lives here */}
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.3 }}
            className="w-full flex flex-col"
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-lora text-primary">
              Working Globally
            </h3>

            <p className="font-nixie mt-4 text-sm md:text-base lg:text-lg text-black max-w-xl">
              We partner with businesses across the world, delivering customized
              solutions that drive growth, generate leads, and maximize revenue.
              We tailor our strategies to fit each region, helping companies
              unlock opportunities, expand their reach, and achieve measurable
              results on a global scale.
            </p>

            <div className="flex items-center gap-3 mt-6 font-bold">
              <div className="p-1 rounded-full bg-primary inline-flex items-center justify-center">
                <HiArrowCircleRight className="text-white w-4 h-4" />
              </div>
              <p>Proven experience working with international markets</p>
            </div>

            <div className="flex items-center gap-3 mt-4 font-bold">
              <div className="p-1 rounded-full bg-primary inline-flex items-center justify-center">
                <HiArrowCircleRight className="text-white w-4 h-4" />
              </div>
              <p>Strong communication across time zones and cultures</p>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.3 }}
            className="w-full flex justify-center"
          >
            <img
              src={pic}
              className="w-full max-w-md md:max-w-lg lg:max-w-xl transform scale-x-[-1]"
              alt="Global illustration"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Workings;

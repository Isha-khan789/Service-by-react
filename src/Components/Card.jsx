import React from "react";
import { TiTick } from "react-icons/ti";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";
const plans = [
  {
    title: "B2B | B2C",
    subtitle: "De-Risked Model",
    price: "$100",
    billing: "/ One-Time",
    button: "Start Trial",
    features: [
      "Full access to our core service",
      "50 hours of dedicated service",
      "3 Solid Demos/Meetings/Quotations",
      "Tools Included",
      "Money-Back Guarantee, If Failed",
      "24/7 Communication Open",
      "Weekly/Monthly Performance Reports",
    ],
  },
  {
    title: "B2B",
    subtitle: "Outbound Engine",
    price: "$3,000",
    billing: "/ Monthly",
    highlight: true,
    badge: "Most Popular",
    button: "Buy It",
    features: [
      "Multichannel Outreach",
      "Monthly 160 Hours",
      "Dialer, SMS, Email & LinkedIn Tool Included",
      "Up to 8,000 Targeted Prospects",
      "Up to 15-25 Demos/Meetings/Quotations",
      "Dedicated Manager – POC",
      "24/7 Communication Open",
      "Weekly/Monthly Performance Reports",
    ],
  },
  {
    title: "B2C - POD",
    subtitle: "High Volume Cold Calling",
    price: "$5,000",
    billing: "/ Monthly",
    button: "Buy It",
    features: [
      "Auto/Power Dialer Included",
      "5 Cold Caller + 1 Team Lead",
      "Up to 5,000 Dial Numbers Daily",
      "3 Years Experienced Cold caller",
      "Dedicated Manager – POC",
      "24/7 Communication Open",
      "Weekly/Monthly Performance Reports",
    ],
  },
];

const Card = () => {
  return (
    <>
      <motion.div
        variants={fadeIn("fade", 0.2)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.7 }}
        className="p-8 mt-9 flex flex-col items-center"
      >
        <h3 className="text-center text-3xl md:text-4xl text-primary font-lora text-primary mb-12">
          Choose The Right Plans That’s Right For You
        </h3>
      </motion.div>

      <div className="py-16 px-6 flex justify-center font-lora">
        <motion.div
          variants={fadeIn("fade", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full"
        >
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border border-primary p-8 flex flex-col items-center text-center bg-white shadow-md ${
                plan.highlight ? "scale-110" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute animate-pulse -top-5 bg-white border border-primary text-primary px-6 py-1 rounded-full text-sm">
                  {plan.badge}
                </div>
              )}

              <h3 className="text-xl font-semibold mt-4">{plan.title}</h3>
              <p className="text-gray-600">{plan.subtitle}</p>

              <h2 className="text-4xl font-bold mt-4 text-[#4A1F6A]">
                {plan.price}
                <span className="text-sm font-normal">{plan.billing}</span>
              </h2>

              <ul className="mt-6 space-y-3 w-full text-left px-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-sm flex items-start gap-x-3">
                    <TiTick className="text-green-500 mt-1" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className="mt-6 px-8 py-2 rounded-full 
  bg-linear-to-l from-black to-primary 
  text-white 
  hover:bg-white 
  hover:text-transparent hover:bg-clip-text hover:bg-linear-to-l hover:from-black hover:to-primary
  cursor-pointer 
  border border-primary 
  font-lora
  transition-all"
              >
                {plan.button}
              </button>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default Card;

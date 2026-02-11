import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";
// Accordion Item Component
// Accordion Item Component
const AccordionItem = ({ question, answer }) => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className="p-4   mb-4  w-full md:w-3/4 lg:w-2/3 mx-auto ">
      <div
        className="flex items-center cursor-pointer  text-[#2F2C2B] w-full justify-between" // Added justify-between
        onClick={() => setToggle(!toggle)}
      >
        <h3 className="text-lg font-normal grow truncate">{question}</h3>
        <span className="ml-4 lg:shrink-0">
          {" "}
          {/* Adjusted margin */}
          {toggle ? <FaMinus /> : <FaPlus />}
        </span>
      </div>
      {toggle && <p className="mt-4 text-gray-600 text-left">{answer}</p>}
    </div>
  );
};

const Accordian = () => {
  const faqs = [
    {
      question: "What services do you provide?",
      answer:
        "We do a bit of everything to keep your biz moving: sales, lead gen, marketing, customer support, Virtual Assistants (VAs), and even software development. Doesn’t matter if you’re just starting out, leveling up, or already running big, we’ve got options that fit your grind.",
    },
    {
      question: "How much do your services cost?",
      answer:
        "No flat tag here. You can roll with a subscription plan, sign up and start getting results, or keep it chill with an hourly setup if that fits better. Price depends on what you need, but we keep it straight-up and transparent.",
    },
    {
      question: "Can I try before committing long-term?",
      answer:
        "Yeah, no stress. We offer a 7-day paid trial where we show you what we can do. You see the work, check the results, and then decide if you wanna keep rolling with us. Simple as that.",
    },
    {
      question: "What makes your approach different?",
      answer:
        "We keep things practical and straightforward. No overpromising, just clear strategies and consistent support built around your business needs.",
    },
    {
      question: "How do I get started?",
      answer:
        "Easy move. Book a call or grab a service plan, and one of our account managers will hit you back within a couple hours to set up your onboarding. Quick and smooth.",
    },
  ];

  const [showAll, setShowAll] = useState(false);

  const visibleFAQs = showAll ? faqs : faqs.slice(0, 3);

  return (
    <div
      variants={fadeIn("fade", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.7 }}
      className=" max-w-8xl bg-white mt-9   sm:max-w-8xl  font-display mx-auto text-center"
    >
      <h3 className="text-5xl font-normal mb-10  text-primary">FAQ</h3>

      <div className="flex flex-col items-between lg:px-1   text-left">
        {visibleFAQs.map((faq, index) => (
          <AccordionItem
            key={index}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
      </div>

      {faqs.length > 3 && (
        <button
          className="rounded-full 
  bg-linear-to-l from-black to-primary 
  text-white 
  hover:bg-white 
  hover:text-transparent hover:bg-clip-text hover:bg-linear-to-l hover:from-black hover:to-primary
  cursor-pointer 
  border border-primary 
  font-lora px-7 py-3 
  transition-all"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

export default Accordian;

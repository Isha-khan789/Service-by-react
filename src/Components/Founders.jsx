import React from "react";
import pic from "../assets/pay.svg";
import { CiStar } from "react-icons/ci";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";
import picc from "../assets/Jay.jpg";
const testimonials = [
  {
    text: "“An outstanding team that booked 100+ meetings for our solution and consistently performed at a high level”",
    name: "Jay White",
    role: "/Founder of Focal Softwares",
    img: picc,
  },
  {
    text: "“What stood out about Haseeb was his ability to understand our challenges quickly and execute with precision. The growth and revenue impact followed naturally”",
    name: "Jay White",
    role: "/Founder & CEO",
    img: pic,
  },
  {
    text: "“Haseeb achieved incredible results, generating $18,000 in sales for a plastic bag business in just 60 days. His strategy, execution, and drive are truly remarkable”",
    name: "Jay White",
    role: "/CEO of Plastic Place",
    img: pic,
  },
];

const Founders = () => {
  return (
    <motion.section
      variants={fadeIn("fade", 0.2)}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: false, amount: 0.7 }}
      className="bg-white py-16 px-6"
    >
      <h2 className="text-center text-3xl md:text-4xl text-primary font-lora text-primary mb-12">
        Words from Founders We’ve Worked With
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
        {testimonials.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-4">
            <img
              src={item.img}
              alt={item.name}
              className="w-20 h-20 rounded-full object-cover shadow-md"
            />

            <p className="text-gray-600 font-nixie px-4">{item.text}</p>

            <div className="text-yellow-400 text-lg flex ">
              <CiStar />
              <CiStar />
              <CiStar />
              <CiStar />
              <CiStar />
            </div>

            <div>
              <p className="font-semibold text-primary">
                {item.name}
                <span className="text-sm font-lora text-gray-400">
                  {" "}
                  {item.role}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Founders;

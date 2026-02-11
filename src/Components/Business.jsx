import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utilities/animationVariants";
const data = [
  {
    title: "Frustrating Experience With The Past Vendors",
    subtitle:
      "Stop wasting time and resources on unreliable partners — work with a team that delivers consistent results.",
    description: `
Many businesses face challenges when previous vendors fail to deliver on promises, miss deadlines, or provide inconsistent quality. These setbacks slow growth, create inefficiencies, and reduce confidence in outsourcing critical tasks. Our approach is reliable, transparent, and results-driven, helping you scale your business without the frustration.
- Missed Deadlines
- Low-Quality Work
- Poor Communication
- Hidden Costs
- Inconsistent Results`,
  },
  {
    title: "Inconsistent Lead Quality",
    subtitle:
      "Stop wasting effort on leads that don’t convert — partner with a team that delivers opportunities that count.",
    description: `
     Many businesses struggle when leads are unreliable, irrelevant, or poorly targeted. Following the wrong prospects wastes time, frustrates teams, and slows growth. Our process focuses on verified, high-potential leads, ensuring every opportunity drives meaningful results.
 - Irrelevant Prospects
 - Low Response Rates
 - Wrong Contacts
 - Outdated or Duplicate Data
 - Lost Opportunities
`,
  },
  {
    title: "No Show up Prospects",
    subtitle:
      "Stop losing time to prospects who never show up — work with a team that delivers committed, qualified opportunities.",
    description: `
     Many businesses face frustration when scheduled meetings fall through or prospects fail to attend. No-shows waste time, disrupt sales momentum, and slow revenue growth. Our approach ensures reliable, pre-qualified prospects who are engaged and ready to meet, so every appointment has real value.
 - Unreliable Attendees
 - Cancelled Meetings
 - No Communication
 - Wasted Time
 - Missed Opportunities
`,
  },
  {
    title: "Disconnected Sales & Marketing",
    subtitle:
      "Stop losing opportunities due to misaligned sales and marketing — work with a team that connects strategy with execution.",
    description: ` 
    Many businesses struggle when sales and marketing teams are out of sync, causing missed opportunities, inconsistent messaging, and slower revenue growth. Our approach aligns both teams, streamlines processes, and ensures every lead is nurtured effectively, so your business can scale predictably.
 - Misaligned Goals
 - Inconsistent Messaging
 - Missed Opportunities
 - Inefficient Processes
 - Reduced Revenue Impact
`,
  },
  {
    title: "Slow Deal Closer",
    subtitle:
      "Eliminate revenue drag from stalled opportunities — partner with a team that accelerates deal velocity with precision.",
    description: `
     Many organizations struggle when prospects linger in the pipeline, delaying revenue recognition and impeding growth. Inefficient follow-ups, inconsistent engagement, or fragmented processes often cause deals to stagnate. Our approach optimizes the sales cycle, enforces disciplined engagement, and drives accelerated, predictable closures, ensuring maximum impact on your bottom line.
 - Extended Sales Cycles
 - Delayed Engagement
 - Inconsistent Prospect Interaction
 - Fragmented Processes
 - Revenue Leakage
`,
  },
  {
    title: "Repeatable & Increaseable Revenue",
    subtitle:
      "Unlock predictable growth with revenue streams that scale — work with a team that builds repeatable, high-performing sales systems.",
    description: `

     Many businesses struggle to generate consistent revenue, relying on ad-hoc opportunities that limit growth potential. Without structured, scalable processes, even strong sales efforts can plateau. Our approach creates repeatable, measurable, and scalable revenue systems, enabling your business to expand steadily while maximizing profitability.
 - Inconsistent Revenue
 - Unscalable Processes
 - Limited Growth Potential
 - Ad-Hoc Sales Efforts
 - Plateaued Performance
`,
  },
];

const Business = () => {
  const [currentIndex, setcurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setcurrentIndex((prev) => (prev + 1) % data.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col mx-auto  p-8  text-white bg-linear-to-b from-black to-primary gap-8">
      {/* Heading at the top and centered */}
      <motion.h3
        variants={fadeIn("fade", 0.2)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.7 }}
        className="text-2xl md:text-3xl font-bold font-lora text-center"
      >
        Challenges You Can Entrust To Us
      </motion.h3>

      {/* Content row */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Titles list */}
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          {data.map((item, i) => (
            <div
              key={i}
              className={`relative cursor-pointer items-center justify-center  font-lora text-lg transition-all duration-500 ease-out ${
                i === currentIndex
                  ? "text-white font-semibold"
                  : "text-gray-400"
              }`}
              onClick={() => setcurrentIndex(i)}
            >
              <motion.div
                variants={fadeIn("right", 0.2)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.7 }}
                className=""
              >
                {item.title}
              </motion.div>

              {i === currentIndex && (
                <div className="absolute bottom-0 left-0 h-0.5 bg-white animate-grow w-full"></div>
              )}
            </div>
          ))}
        </div>

        {/* Description */}
        <motion.div
          variants={fadeIn("left", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.7 }}
          className="w-full md:w-1/2 transition-all flex flex-col  duration-700 ease-out text-white font-bold whitespace-pre-line"
        >
          <div className="font-extrabold text-lg font-lora mb-5">
            {data[currentIndex].subtitle}
          </div>
          <div className="font-normal font-nixie space-y-2 h-75 overflow-y-auto pr-2">
            {data[currentIndex].description.split("\n").map((line, index) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith("- ")) {
                return (
                  <ul key={index} className="list-disc list-inside ml-5">
                    <li>{trimmed.substring(2)}</li>
                  </ul>
                );
              }

              return <p key={index}>{trimmed}</p>;
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Business;

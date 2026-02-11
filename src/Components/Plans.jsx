import React from "react";

const Plans = () => {
  const data = [
    {
      title: "Outreach Setup",
    },
    {
      title: "Predictble ROI 5x-15x",
    },
    {
      title: "Website & App Development",
    },
    {
      title: "Cold Calling",
    },
  ];
  return (
    <div className="justify-center items-center mt-12 p-9 bg-linear-to-t from-[#7689dcfc] to-white ">
      <div className="flex flex-col text-center">
        <h3 className="text-3xl font-bold text-[#647becFC]">Explore Plans</h3>
        <p className="text-3xl font-semibold mt-4 text-gray-500">
          We Build Systems, Scale Your Business, and Increase Revenue.
        </p>
      </div>
      <div className="grid md:grid-cols-4 gap-6 place-items-center">
        {data.map((data, i) => (
          <div
            key={i}
            className="bg-white w-60 h-40 rounded-3xl  mt-5 flex items-start justify-center pt-8 font-semibold text-gray-600 shadow-lg"
          >
            {data.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;

import React from "react";
import hero from "../../assets/hero.jpg";
import user1 from "/src/assets/User1.jpg";
import user2 from "/src/assets/User2.jpg";
import user3 from "/src/assets/User3.jpg";
import house1 from "/src/assets/house1.jpg";
import house2 from "/src/assets/house2.jpg";

const Hero = () => {
  const stats = [
    {
      id: 1,
      number: "10M+",
      label: "Customer",
      avatars: [user1, user2, user3],
      bgColor: "bg-gray-200",
      border: true,
    },
    {
      id: 2,
      number: "12K+",
      label: "Elegant Properties",
      bgImage: house1,
    },
    {
      id: 3,
      number: "8+",
      label: "Experience",
      bgImage: house2,
    },
  ];

  return (
    <div className="pb-16 font-family"> {/* Extra bottom padding for mobile spacing */}
      {/* Background image */}
      <div className="relative w-full mb-20 md:mb-28">
        <img
          src={hero}
          alt=""
          className="w-full h-[400px] md:h-[650px] object-cover"
        />

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/30 flex items-center">
          <div className="text-white px-4 md:px-20 max-w-3xl">
            <h1 className="text-xl md:text-3xl font-bold leading-tight mb-4">
              Unlocking Smart Property Choices for You
            </h1>
            <p className="mb-6 text-sm md:text-lg">
              Discover a curated selection of residential and commercial
              properties tailored to your needs. Whether you're looking to buy,
              invest, or list your property, our trusted platform offers expert
              guidance, verified listings, and a seamless experience from start
              to finish.
            </p>
            <button className="cursor-pointer bg-blue-500/30 backdrop-blur-md border border-blue-300/40 px-4 py-2 rounded shadow-md text-white hover:bg-blue-500/40 transition">
              Search
            </button>
          </div>
        </div>

        {/* Bottom White Card */}
        {/* Bottom White Card */}
<div
  className="
    absolute 
    md:bottom-[-50px] md:left-1/2 md:transform md:-translate-x-1/2
    w-[95%] md:w-[80%] 
    bg-white rounded-xl shadow-lg px-4 md:px-6 py-6
    mt-4 md:mt-0 mb-10
  "
>
  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center text-center md:text-left">
    
    {/* Name */}
    <div className="md:border-r md:border-gray-300 md:pr-4">
      <p className="text-sm text-gray-500">Name</p>
      <p className="font-semibold">Priya</p>
    </div>

    {/* Property Type */}
    <div className="md:border-r md:border-gray-300 md:pr-4">
      <p className="text-sm text-gray-500">Property Type</p>
      <p className="font-semibold">Duplex House</p>
    </div>

    {/* Price Range */}
    <div className="md:border-r md:border-gray-300 md:pr-4">
      <p className="text-sm text-gray-500">Price Range</p>
      <p className="font-semibold">₹2,00,000 – ₹4,00,000</p>
    </div>

    {/* Mobile Number */}
    <div className="md:border-r md:border-gray-300 md:pr-4">
      <p className="text-sm text-gray-500">Mobile Number</p>
      <p className="font-semibold">+91 987654321</p>
    </div>

    {/* Button */}
    <div className="flex justify-center md:justify-end">
      <button className="w-full md:w-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
        Enquiry Now
      </button>
    </div>
  </div>
</div>


      </div>

      {/* Experience Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 
      max-w-5xl mx-auto px-4 md:mt-0 mt-100 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`relative rounded-xl overflow-hidden p-4 min-h-[120px] flex 
                flex-col justify-between shadow-xl shadow-blue-50 ${
              stat.bgImage
                ? `bg-cover bg-center text-white`
                : `${stat.bgColor} text-black`
            } ${stat.border ? "border-1 border-gray-400" : ""}`}
            style={stat.bgImage ? { backgroundImage: `url(${stat.bgImage})` } : {}}
          >
            {/* Light cards */}
            {!stat.bgImage && (
              <>
                <h2 className="text-xl md:text-2xl font-bold">{stat.number}</h2>
                <p className="text-sm">{stat.label}</p>
                {stat.avatars && (
                  <div className="flex -space-x-2 mt-4">
                    {stat.avatars.map((avatar, index) => (
                      <img
                        key={index}
                        src={avatar}
                        alt=""
                        className="w-8 h-8 rounded-full border-2 border-white"
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Dark overlay cards */}
            {stat.bgImage && (
              <>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 flex flex-col justify-center items-start p-4">
                  <h2 className="text-xl md:text-2xl font-bold">{stat.number}</h2>
                  <p className="text-sm">{stat.label}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="text-center space-y-4 py-10">
        <h1 className="md:text-3xl text-2xl font-bold">Smart Homes. Smarter Investments.</h1>
        <h2 className="md:text-2xl text-lg text-blue-500 font-semibold">Where your lifestyle meets your financial goals.</h2>
        <p className="md:px-40 px-4 text-gray-600 md:text-base text-sm leading-loose">Whether you're buying your first home or expanding your portfolio, our modern residences in Chennai offer exceptional value, design, and location. Discover gated community villas, ready-to-move flats, and independent homes—all thoughtfully planned for comfort, convenience, and capital growth.</p>
        <button className="bg-blue-400 hover:bg-blue-500 cursor-pointer px-4 py-1 rounded-md shadow-xl text-white">Find the Right Space for You</button>
      </div>
    </div>
  );
};

export default Hero;

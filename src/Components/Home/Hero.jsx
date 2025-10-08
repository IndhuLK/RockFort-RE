import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import user1 from "/src/assets/User1.jpg";
import user2 from "/src/assets/User2.jpg";
import user3 from "/src/assets/User3.jpg";
import house1 from "/src/assets/house1.jpg";
import house2 from "/src/assets/house2.jpg";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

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

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true, // fade only image transition
  };

  const images = [user1, user2, user3];

  return (
    <div className="pb-16 font-family relative">
      {/* Background Slider */}
      <div className="relative w-full h-[400px] md:h-[650px] overflow-hidden">
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-[400px] md:h-[650px] object-cover"
              />
            </div>
          ))}
        </Slider>

        {/* Fixed Overlay Text */}
        <div className="absolute inset-0 bg-black/30 flex items-center">
          <div
            className="text-white px-4 md:px-20 max-w-3xl"
            data-aos="fade-right"
          >
            <h1 className="text-xl md:text-3xl font-bold leading-tight mb-4">
              Own Your Dream Plot, Villa and Resort in Trichy
            </h1>
            <p className="mb-6 text-sm md:text-lg">
              Explore a wide range of residential and commercial plots in Trichy.
              Whether you want to buy or invest, we provide verified listings,
              expert guidance, and a smooth experience from start to finish.
            </p>
            <a href="/projects">
              <button className="cursor-pointer bg-blue-500/30 backdrop-blur-md border border-blue-300/40 px-4 py-2 rounded shadow-md text-white hover:bg-blue-500/40 transition">
                View More
              </button>
            </a>
          </div>
        </div>

        {/* White Info Card */}
        <div
          className="absolute md:bottom-[-50px] md:left-1/2 md:transform md:-translate-x-1/2 w-[95%] md:w-[80%] bg-white rounded-xl shadow-lg px-4 md:px-6 py-6 mt-4 md:mt-0 mb-10"
          data-aos="zoom-in"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center text-center md:text-left">
            <div className="md:border-r md:border-gray-300 md:pr-4">
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-semibold">Priya</p>
            </div>
            <div className="md:border-r md:border-gray-300 md:pr-4">
              <p className="text-sm text-gray-500">Property Type</p>
              <p className="font-semibold">Duplex House</p>
            </div>
            <div className="md:border-r md:border-gray-300 md:pr-4">
              <p className="text-sm text-gray-500">Price Range</p>
              <p className="font-semibold">₹2,00,000 – ₹4,00,000</p>
            </div>
            <div className="md:border-r md:border-gray-300 md:pr-4">
              <p className="text-sm text-gray-500">Mobile Number</p>
              <p className="font-semibold">+91 987654321</p>
            </div>
            <div className="flex justify-center md:justify-end">
              <button className="w-full md:w-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
                Enquiry Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto px-4 md:mt-0 mt-100 mb-10"
        data-aos="fade-up"
      >
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`relative rounded-xl overflow-hidden p-4 min-h-[120px] flex flex-col justify-between shadow-xl shadow-blue-50 ${
              stat.bgImage
                ? `bg-cover bg-center text-white`
                : `${stat.bgColor} text-black`
            } ${stat.border ? "border-1 border-gray-400" : ""}`}
            style={
              stat.bgImage ? { backgroundImage: `url(${stat.bgImage})` } : {}
            }
            data-aos="zoom-in"
          >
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

            {stat.bgImage && (
              <>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 flex flex-col justify-center items-start p-4">
                  <h2 className="text-xl md:text-2xl font-bold">
                    {stat.number}
                  </h2>
                  <p className="text-sm">{stat.label}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Final Section */}
      <div className="text-center space-y-4 py-10" data-aos="fade-up">
        <h1 className="md:text-3xl text-2xl font-bold">
          Secure Your Future with Premium Plots in Trichy.
        </h1>
        <h2 className="md:text-2xl text-lg text-blue-500 font-semibold">
          Where your lifestyle meets your financial goals.
        </h2>
        <p className="md:px-40 px-4 text-gray-600 md:text-base text-sm leading-loose">
          Whether you're buying your first plot or planning to invest, our
          premium plots in Trichy offer excellent value, prime locations, and
          strong future growth. Discover residential and commercial plots
          designed for convenience, investment, and capital appreciation.
        </p>
        <button className="bg-blue-400 hover:bg-blue-500 cursor-pointer px-4 py-1 rounded-md shadow-xl text-white">
          Find the Right Space for You
        </button>
      </div>
    </div>
  );
};

export default Hero;

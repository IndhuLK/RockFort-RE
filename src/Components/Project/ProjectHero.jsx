import React, { useEffect } from "react";
import bannerImg from "../../assets/Project.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const ProjectHero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true, // animation runs only once
    });
  }, []);

  return (
    <div className="font-family">
      <section className="relative w-full h-[500px] flex items-center justify-center font-family mb-5">
        {/* Image */}
        <img
          src={bannerImg}
          alt="Property Banner"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 bg-opacity-50"></div>

        {/* Text Content */}
        <div
          className="absolute z-10 text-center px-4 max-w-3xl"
          data-aos="fade-up" // 🔹 AOS effect
        >
          <h1
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            data-aos="fade-down" // 🔹 AOS effect
          >
            Your Dream Property, Thoughtfully Designed
          </h1>
          <p
            className="text-sm md:text-base text-white max-w-xl"
            data-aos="fade-up" // 🔹 AOS effect
            data-aos-delay="200" // small delay
          >
            Discover premium plots in Trichy designed for smart living. Enjoy a
            prime location, easy access, and investment potential you can trust.
          </p>
        </div>
      </section>

      {/* Info Box 
      <div
        className="max-w-4xl mx-auto bg-white shadow-md rounded-lg border 
        border-gray-100 p-6 py-10 mt-3 mb-5"
        data-aos="zoom-in" // 🔹 AOS effect
      >
        <div className="grid grid-cols-1 md:grid-cols-3 text-center md:text-left gap-6">
          
          <div data-aos="fade-right">
            <p className="text-gray-500 text-md md:text-lg font-medium">Location</p>
            <p className="text-black font-semibold mt-1 md:text-base text-sm">
              Chennai
            </p>
          </div>

          
          <div data-aos="fade-up">
            <p className="text-gray-500 text-md md:text-lg font-medium">
              Property Type
            </p>
            <p className="text-black font-semibold mt-1 md:text-base text-sm">
              Villas / Plots / Flats
            </p>
          </div>

        
          <div data-aos="fade-left">
            <p className="text-gray-500 text-md md:text-lg font-medium">
              Plot Size / BHK
            </p>
            <p className="text-black font-semibold mt-1 md:text-base text-sm">
              1200 Sq.ft / 2BHK, 3BHK
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default ProjectHero;

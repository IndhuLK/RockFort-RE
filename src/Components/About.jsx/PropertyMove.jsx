import React, { useEffect } from "react";
import bgImage from "../../assets/BgProperty.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const PropertyMove = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative py-12 font-family overflow-hidden">
      {/* Background Image */}
      <img
        src={bgImage}
        alt="Dream Home"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative container mx-auto px-4 flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Left Content */}
        <div
          className="text-white md:w-1/2 md:mt-10 text-center"
          data-aos="fade-right"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Make Your Property Move With Confidence
          </h2>
          <p className="text-lg leading-loose" data-aos="fade-up" data-aos-delay="200">
            We’re here to make buying property simple, transparent, and
            rewarding. Contact us now and take the first step toward your future
            home.
          </p>
        </div>

        {/* Right Form */}
        <div
          className="bg-white/80 p-6 rounded-lg shadow-lg md:w-1/3"
          data-aos="fade-left"
        >
          <h3 className="text-lg font-semibold mb-4">
            Talk to Us. Your New Home Awaits.
          </h3>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="border border-gray-400 p-2 rounded focus:outline-none"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              className="border border-gray-400 p-2 rounded focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email Id"
              className="border border-gray-400 p-2 rounded focus:outline-none"
            />

            {/* Checkbox */}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              Send me updates on WhatsApp
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className=" cursor-pointer bg-blue-500 hover:bg-blue-600 hover:text-white py-2 rounded font-medium"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PropertyMove;

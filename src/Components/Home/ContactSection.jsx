import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import bgImage from "../../assets/hero.jpg"; 

const ContactSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="relative bg-cover bg-center py-12"
      style={{ backgroundImage: `url(${bgImage})` }}
      data-aos="fade-up"
    >
      <div className="bg-black/40 absolute inset-0"></div>

      <div className="relative container mx-auto px-4 flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Left Content */}
        <div className="text-white md:w-1/2" data-aos="fade-right">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let’s Talk About Your Dream Home
          </h2>
          <p className="text-lg leading-relaxed">
            Have a question or ready to explore properties? Whether it’s a villa,
            flat, or plot — we’re just one message away. Fill in your details,
            and we’ll connect with you quickly!
          </p>
        </div>

        {/* Right Form */}
        <div
          className="bg-white/80 p-6 rounded-lg shadow-lg md:w-1/3"
          data-aos="fade-left"
        >
          <h3 className="text-lg font-semibold mb-4">
            Reach Out. Move In Sooner.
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
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-medium"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

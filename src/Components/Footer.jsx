import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <footer className="bg-blue-100 py-10 px-4 font-family">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Logo / Title */}
        <h2
          className="text-2xl sm:text-3xl font-bold mb-6 text-center"
          data-aos="fade-up"
        >
          Rockfort Developers
        </h2>

        {/* Footer Nav Links */}
        <nav
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mb-8 text-center"
          data-aos="zoom-in"
        >
          <a href="/" className="text-gray-800 hover:text-blue-600">
            Home
          </a>
          <a href="/projects" className="text-gray-800 hover:text-blue-600">
            Projects
          </a>
          <a href="/about" className="text-gray-800 hover:text-blue-600">
            About Us
          </a>
          <a href="/blogs" className="text-gray-800 hover:text-blue-600">
            Blogs
          </a>
          <a href="/contact" className="text-gray-800 hover:text-blue-600">
            Contact
          </a>
        </nav>

        {/* Email Subscription */}
        <div
          className="flex flex-col sm:flex-row w-full max-w-md mb-6 gap-3 sm:gap-0"
          data-aos="fade-right"
        >
          <input
            type="email"
            placeholder="Email Id"
            className="flex-1 border border-gray-300 rounded-md sm:rounded-l-md sm:rounded-r-none px-3 py-2 outline-none"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md sm:rounded-r-md sm:rounded-l-none hover:bg-blue-700 cursor-pointer">
            Enquiry Now
          </button>
        </div>

        {/* Footer Description */}
        <p
          className="text-center text-sm sm:text-base text-gray-700 max-w-2xl px-2"
          data-aos="fade-up"
        >
          We're committed to helping you find more than just a house — we help
          you discover a place to call home. From approved plots to premium
          villas and flats, we offer secure, well-connected properties across
          prime locations.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

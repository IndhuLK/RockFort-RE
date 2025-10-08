import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { MapPin, ShoppingCart, Bus, Hospital, School } from "lucide-react";

const LocationSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="font-family">
      <div className="max-w-6xl mx-auto p-6">
        {/* Heading */}
        <h2
          className="text-2xl font-bold mb-2"
          data-aos="fade-up"
        >
          Well Connected Plots for the Brochure.
        </h2>
        <p
          className="text-gray-600 mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Enjoy quick access to everything you need—schools, hospitals, transport,
          and more—all just minutes away from your doorstep.
        </p>

        {/* Map Background */}
        <div
          className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg"
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          <iframe
            title="Trichy Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.052234399646!2d78.68209021479402!3d10.790483692311827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baa8d704fc8d9a7%3A0x9aebf94e5a67c8a7!2sTiruchirappalli%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          {/* Transparent Info Cards */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* Schools */}
              <div
                className="bg-white/80 backdrop-blur-md rounded-xl p-4 w-64 shadow-md"
                data-aos="fade-right"
              >
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <School size={18} className="text-blue-600" /> Schools
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>Sunshine International School – 1.5 km</li>
                  <li>Vetri Vidyalaya – 2.3 km</li>
                </ul>
              </div>

              {/* Hospitals */}
              <div
                className="bg-white/80 backdrop-blur-md rounded-xl p-4 w-64 shadow-md"
                data-aos="fade-left"
              >
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <Hospital size={18} className="text-red-600" /> Hospitals
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>Global Hospital – 3.2 km</li>
                  <li>Apollo Clinic – 2.0 km</li>
                </ul>
              </div>

              {/* Supermarkets */}
              <div
                className="bg-white/80 backdrop-blur-md rounded-xl p-4 w-64 shadow-md"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <ShoppingCart size={18} className="text-green-600" /> Supermarkets
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>Reliance Smart – 1.2 km</li>
                  <li>More Supermarket – 1.8 km</li>
                </ul>
              </div>

              {/* Transport */}
              <div
                className="bg-white/80 backdrop-blur-md rounded-xl p-4 w-64 shadow-md"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <Bus size={18} className="text-yellow-600" /> Transport Access
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>Tiruchirappalli Railway Station – 5.0 km</li>
                  <li>Upcoming Metro Station – 3.5 km</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SiteVisitForm */}
      <div
        className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        {/* Left Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Schedule a Free Site Visit Today
          </h2>
          <p className="text-gray-600 leading-loose">
            Leave your details below and our property experts will get in touch
            with you shortly. No spam—just genuine support.
          </p>
        </div>

        {/* Right Form */}
        <div
          className="bg-blue-500 rounded-2xl p-8 shadow-lg text-white"
          data-aos="zoom-in"
        >
          <h3 className="text-lg font-semibold mb-6 text-center">
            Book a Free Site Visit
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 rounded-md text-white border border-white outline-none"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full px-4 py-2 rounded-md text-white border border-white outline-none"
            />
            <input
              type="email"
              placeholder="Email Id"
              className="w-full px-4 py-2 rounded-md text-white border border-white outline-none"
            />

            <label className="flex items-center text-sm text-gray-200">
              <input type="checkbox" className="mr-2 accent-white" />
              Send me updates on WhatsApp
            </label>

            <button
              type="submit"
              className="cursor-pointer w-full bg-white text-blue-600 font-semibold py-2 
              rounded-md shadow hover:bg-gray-100 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LocationSection;

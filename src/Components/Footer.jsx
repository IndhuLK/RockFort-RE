import React, { useEffect } from "react";
import logo from "/src/assets/Logo.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import insta from '/src/assets/insta.png'
import whatsapp from '/src/assets/whatsapp.png'
import youtube from '/src/assets/youtube.png'
import facebook from '/src/assets/facebook.png'

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const pages = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Properties", href: "/property" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact Us", href: "/contact" },
  ];

  const contactInfo = {
    address:
      "Lumni Ave, Indian Institute Of Technology, Chennai, Tamil Nadu 600036",
    phone: "+91 987654321",
    email: "abc@gmail.com",
  };

  return (
    <footer
      className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-family"
      data-aos="fade-up"
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
        {/* Logo & Description */}
        <div className="flex flex-col md:pr-8" data-aos="fade-right">
          <img src={logo} alt="Logo" className="w-50" />
          <p className="text-sm md:text-base leading-loose mt-3 text-gray-700 hover:text-gray-800">
            We’re committed to helping you discover more than just land—we help
            you find the right property to build your future. From approved
            plots to prime properties, we offer secure, well-connected land
            across top locations.
          </p>
        </div>

        {/* Pages Section */}
        <div
          className="flex flex-col md:border-l md:border-gray-300 md:pl-8 md:pr-8"
          data-aos="fade-up"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 md:text-center">
            Quick Links
          </h3>
          <ul className="space-y-2 w-full md:text-center">
            {pages.map((page, index) => (
              <li key={index}>
                <a
                  href={page.href}
                  className="text-gray-600 hover:text-gray-900 text-sm"
                >
                  {page.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Section */}
        <div
          className="flex flex-col md:border-l md:border-gray-300 md:pl-8"
          data-aos="fade-left"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Follow Us
          </h3>

          <div className="grid grid-cols-4 gap-2">
            {/* Top row */}
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <img
                src={insta}
                alt="Instagram"
                className="w-10 h-10 object-contain hover:scale-110 transition"
              />
            </a>
            <a
              href="https://wa.me/91987654321"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={whatsapp}
                alt="WhatsApp"
                className="w-10 h-10 object-contain hover:scale-110 transition"
              />
            </a>

            {/* Bottom row */}
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img
                src={facebook}
                alt="Facebook"
                className="w-10 h-10 object-contain hover:scale-110 transition"
              />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <img
                src={youtube}
                alt="YouTube"
                className="w-10 h-10 object-contain hover:scale-110 transition"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Horizontal Line */}
      <hr className="my-8 border-gray-300 w-full max-w-4xl mx-auto" />

      {/* Bottom Text */}
      <p className="text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Your Company Name. All rights
        reserved.
      </p>
    </footer>
  );
};

export default Footer;

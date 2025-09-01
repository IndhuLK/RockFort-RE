import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "/src/assets/Logo.jpg";
import EnquiryForm from "./EnquiryForm";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState({});
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "Projects",
      href: "/projects",
      submenu: [
        { name: "Projects Page Banner", href: "/projects" },
        { name: "Blog Page Banner", href: "/projects/blog-page-banner" },
      ],
    },
    { name: "About Us", href: "/about" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  const activeClasses =
    "text-blue-500 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-blue-500 before:content-[''] before:absolute before:left-0 before:-top-1 before:w-full before:h-[2px] before:bg-blue-500";

  const normalClasses = "text-gray-700 hover:text-blue-500";

  const toggleSubmenu = (name) => {
    setSubmenuOpen((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative font-family">
      <nav className="bg-white shadow-md relative z-20">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-10 w-auto object-contain" />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a
                  href={link.href}
                  className={`relative font-medium transition-colors duration-200 ${
                    location.pathname === link.href
                      ? activeClasses
                      : normalClasses
                  }`}
                >
                  {link.name}
                </a>

                {/* Desktop Submenu */}
                {link.submenu && (
                  <div
                    className="absolute top-full left-0 mt-1 bg-white shadow-md rounded-md 
                  opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all 
                  duration-200 z-50 text-sm"
                  >
                    {link.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        className={`block px-4 py-2 whitespace-nowrap ${
                          location.pathname === sub.href
                            ? activeClasses + " bg-gray-100"
                            : normalClasses
                        }`}
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Enquiry Button */}
          <div className="hidden md:block">
            {/* Enquiry Now Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer"
            >
              Enquiry Now
            </button>

            {/* Popup Modal */}
            {isOpen && (
              <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-lg w-[90%] md:w-[800px] relative">
                  {/* Close Button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl cursor-pointer"
                  >
                    ✖
                  </button>

                  {/* Your Existing Enquiry Form */}
                  <EnquiryForm />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-2"
            >
              {isMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-md text-left">
            <div className="flex flex-col space-y-2 p-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <button
                    className={`w-full text-left font-medium py-2 px-2 ${
                      location.pathname === link.href
                        ? activeClasses
                        : normalClasses
                    }`}
                    onClick={() => link.submenu && toggleSubmenu(link.name)}
                  >
                    {link.name}
                  </button>

                  {/* Mobile Submenu */}
                  {link.submenu && submenuOpen[link.name] && (
                    <div className="pl-4 flex flex-col space-y-1">
                      {link.submenu.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className={`block py-1 px-2 ${
                            location.pathname === sub.href
                              ? activeClasses + " bg-gray-100 rounded"
                              : normalClasses
                          }`}
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => setIsOpen(true)}
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer"
              >
                Enquiry Now
              </button>

              {/* Popup Modal */}
              {isOpen && (
                <div
                  className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center 
        justify-center z-50 overflow-hidden"
                >
                  <div className="bg-white rounded-lg shadow-lg w-[90%] md:w-[800px] relative">
                    {/* Close Button */}
                    <button
                      onClick={() => setIsOpen(false)}
                      className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl cursor-pointer"
                    >
                      ✖
                    </button>

                    {/* Your Existing Enquiry Form */}
                    <EnquiryForm />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;

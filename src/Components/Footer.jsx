import React from "react";
import logo from "/src/assets/Logo.jpg";

const Footer = () => {
  const pages = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Properties", href: "/property" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact Us", href: "/contact" },
  ];

  const contactInfo = {
    address:
      "lumni Ave, Indian Institute Of Technology, Chennai, Tamil Nadu 600036",
    phone: "+91 987654321",
    email: "abc@gmail.com",
  };

  return (
    <footer className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-family">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
        {" "}
        {/* Adjusted gap for vertical lines */}
        {/* Course Section */}
        <div className="flex flex-col md:pr-8">
          {" "}
          {/* Added right padding for spacing before next column's border */}
          <img src={logo} alt="" className="w-50 "/>
          <p className="text-sm md:text-base leading-loose mt-3">
            We’re committed to helping you discover more than just land—we help
            you find the right property to build your future. From approved
            plots to prime properties, we offer secure, well-connected land
            across top locations.
          </p>
        </div>
        {/* Pages Section */}
        <div className="flex flex-col md:border-l md:border-gray-300 md:pl-8 md:pr-8">
          {" "}
          {/* Added left border and padding */}
          <h3 className="text-lg font-semibold text-gray-800 mb-4 md:text-center">
            Quick Links
          </h3>{" "}
          {/* Added text-center */}
          <ul className="space-y-2 w-full md:text-center">
            {" "}
            {/* Added w-full and text-center to align content */}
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
        {/* Contact Information Section */}
        <div className="flex flex-col md:border-l md:border-gray-300 md:pl-8">
          {" "}
          {/* Added left border and padding */}
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Social Links</h3>{" "}
          {/* Empty heading for alignment */}
          <div className="space-y-2 text-sm text-gray-600 flex">
            <p></p>
          </div>
        </div>
      </div>

      {/* Horizontal Line */}
      <hr className="my-8 border-gray-300 w-full max-w-4xl mx-auto" />

      {/* You can add copyright or other bottom content here if needed */}
    </footer>
  );
};

export default Footer;

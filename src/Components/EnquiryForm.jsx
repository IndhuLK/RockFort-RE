import React from "react";
import sampleImg from "/src/assets/sampleImg.jpg";

const EnquiryForm = () => {
  return (
    <div className="flex flex-col md:flex-row w-full h-screen font-family">
      {/* Left Section with Background Image & Text */}
      <div className="relative w-full md:w-1/2 flex items-center justify-center">
  {/* Background Image */}
  <img
    src={sampleImg}
    alt="Description"
    className="rounded-2xl shadow-lg w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

  {/* Text Content */}
  <div className="absolute z-10 p-6 md:p-12 text-white max-w-lg">
    <h2 className="text-2xl md:text-3xl font-bold mb-4">
      We're here to help you find your perfect property
    </h2>
    <p className="mb-3">
      Fill out the form and our team will get back to you shortly
    </p>
    <p className="font-medium">
      Let's take the next step in your real estate journey together.
    </p>
  </div>
</div>

      {/* Right Section with Form */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h3 className="text-lg font-bold text-blue-600 mb-2">
            Enquiry Form
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            We're just one message away from helping you find your dream property.
          </p>

          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Enter Your Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="mt-1 block w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none py-2"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mobile Number
              </label>
              <input
                type="text"
                placeholder="+91"
                className="mt-1 block w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none py-2"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email ID
              </label>
              <input
                type="email"
                placeholder="email id"
                className="mt-1 block w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none py-2"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Message
              </label>
              <textarea
                placeholder="Type here"
                rows="3"
                className="mt-1 block w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none py-2 resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;

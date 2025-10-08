import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Contact from "../../assets/cont.jpg";
import { Phone, Mail, Globe, MapPin } from "lucide-react";
import { Helmet } from "react-helmet";

const ContactUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="font-family overflow-hidden">
       <Helmet>
              <title>Contact Rockfort Real Estate | Premium Properties in Trichy</title>
              <meta
                name="description"
                content="Explore our recent projects and case studies."
              />
              <meta name="keywords" content="projects, portfolio, work" />
              <meta property="og:title" content="Projects | My Website" />
              <meta
                property="og:description"
                content="Explore our recent projects and case studies."
              />
              <meta property="og:type" content="website" />
            </Helmet>
      <section className="relative w-full h-[500px] flex items-center justify-center ">
        {/* Image */}
        <img
          src={Contact}
          alt="Property Banner"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 bg-opacity-50"></div>

        {/* Text Content */}
        <div className="absolute z-10 text-center px-4 max-w-3xl">
          <h1
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            data-aos="fade-up"
          >
            Let’s Connect – We’re Here to Help
          </h1>
          <p
            className="text-sm md:text-base text-gray-200 max-w-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Have questions about a property, project, or your next big move?
            Our team is ready to assist you with personalized support and
            expert guidance. Fill out the form, give us a call, or drop
            by—we’d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <div className="w-full bg-white">
        {/* Contact Section */}
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
          {/* Left: Form */}
          <div data-aos="fade-right">
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 
                focus:ring focus:ring-blue-200 
                focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  placeholder="Mobile number"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 
                focus:ring focus:ring-blue-200 
                focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 
                focus:ring focus:ring-blue-200 
                focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Your message"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 
                focus:ring focus:ring-blue-200 
                focus:border-blue-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-md
                shadow-lg shadow-blue-200 hover:bg-blue-700 transition cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Info */}
          <div data-aos="fade-left">
            <h3 className="text-blue-600 font-semibold mb-2 md:text-2xl text-xl">
              Contact Us
            </h3>
            <h2 className="md:text-xl text-md font-bold mb-3">
              Start Your Property Journey with Us
            </h2>
            <p className="text-gray-600 mb-8 md:text-base text-sm leading-loose">
              Connecting with us is the first step toward finding the perfect
              property. Let’s talk about your needs, preferences, and budget—we’re
              here to help you every step of the way.
            </p>

            {/* Contact Info - 2 column layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-15">
              <div className="flex items-start gap-3" data-aos="zoom-in" data-aos-delay="100">
                <Phone className="text-blue-600" size={20} />
                <div>
                  <p className="font-medium">Call Us</p>
                  <p className="text-sm text-gray-600">+91 987654321</p>
                </div>
              </div>

              <div className="flex items-start gap-3" data-aos="zoom-in" data-aos-delay="200">
                <Mail className="text-blue-600" size={20} />
                <div>
                  <p className="font-medium">Email Us</p>
                  <p className="text-sm text-gray-600">rockfort@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3" data-aos="zoom-in" data-aos-delay="300">
                <Globe className="text-blue-600" size={20} />
                <div>
                  <p className="font-medium">Website</p>
                  <p className="text-sm text-gray-600">www.rockfortdeveloper.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3" data-aos="zoom-in" data-aos-delay="400">
                <MapPin className="text-blue-600" size={20} />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-gray-600">
                    123 Complex, Thillai Nagar, Trichy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="md:px-10 py-5 w-full" data-aos="fade-up">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.466373280228!2d80.24835621428763!3d13.082680790778668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52664fe12c3e59%3A0xb0e66d8d1b77ec2c!2sChennai!5e0!3m2!1sen!2sin!4v1618835442829!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl shadow-lg"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

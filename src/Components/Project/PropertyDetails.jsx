import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Phone, IndianRupee } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import plot1 from "../../assets/Plot1.jpg";
import plot2 from "../../assets/Plot2.jpg";
import Arch from "../../assets/gate.png";
import roadmotor from "../../assets/roadway.gif";
import play from "../../assets/slide.gif";
import EnquiryForm from "../EnquiryForm";
import street from "../../assets/signpost.gif";
import harvesting from "../../assets/harvesting.png";
import drainage from "../../assets/drainage.png";
import sewer from "../../assets/sewer.png";
import road from "../../assets/road.png";
import brickwall from "../../assets/brick-wall.png";
import waterconction from "../../assets/connection.gif";
import cctv from "../../assets/cctv.gif";
import park from "../../assets/park.png";
import streetlight from "../../assets/street-light.gif";
import ground from "../../assets/field.gif";
import guard from "../../assets/security-guard.gif";
import AOS from "aos";
import "aos/dist/aos.css";

// Dummy Data
const properties = [
  {
    id: "1",
    title: "1 Cent Land For Sale - Near Porur, Chennai",
    location: "Chennai",
    price: "10 lak Onwards",
    contact: "+91 98765 43210",
    images: [plot1, plot2], // multiple images for slider
  },
  {
    id: "2",
    title: "Modern Apartment",
    location: "Coimbatore",
    price: "₹75 Lakhs",
    contact: "+91 91234 56789",
    images: [plot2, plot1],
  },
];

const cards = [
  { id: 1, img: Arch, title: "Entrance Arch" },
  { id: 2, img: roadmotor, title: "Concrete Road" },
  { id: 3, img: play, title: "PlayGround" },
  { id: 4, img: street, title: "Street Signages" },
  { id: 5, img: harvesting, title: "Rain Water Harvesting" },
  { id: 6, img: drainage, title: "Storm Water Drain" },
  { id: 7, img: sewer, title: "Underground Drainage" },
  { id: 8, img: brickwall, title: "Compound Wall" },
  { id: 9, img: road, title: "Walking Road" },
  { id: 10, img: waterconction, title: "Drinking Water Connection" },
  { id: 11, img: cctv, title: "24 Hours CCTV Camera" },
  { id: 12, img: park, title: "Landscaping and Park" },
  { id: 13, img: ground, title: "Multi-Court" },
  { id: 14, img: streetlight, title: "Electricity and Street Light" },
  { id: 15, img: guard, title: "Security Guard" },
];

const PropertyDetails = () => {
  const { slug } = useParams();
const property = properties.find((p) => p.slug === slug);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  if (!property) {
    return (
      <div className="text-center py-20 text-red-600 font-bold text-xl">
        Property Not Found
      </div>
    );
  }

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <div className="font-family">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6" data-aos="fade-down">
          {property.title}
        </h1>

        {/* Info Row */}
        <div className="flex justify-between items-center mb-6 font-medium" data-aos="fade-up">
          <div className="flex items-center gap-2 text-gray-700 text-md">
            <MapPin size={20} className="text-red-500" />
            Location: {property.location}
          </div>

          <div className="flex items-center gap-2 text-lg text-black">
            Price: <IndianRupee size={20} className="text-green-600" />
            {property.price}
          </div>

          <div
            className="flex items-center gap-2 text-gray-700 text-md cursor-pointer"
            onClick={() => (window.location.href = `tel:${property.contact}`)}
          >
            <Phone size={20} className="text-blue-600" />
            Contact: {property.contact}
          </div>
        </div>

        {/* Image Slider */}
        <div className="max-w-3xl mx-auto mb-10" data-aos="zoom-in">
          <Slider {...sliderSettings}>
            {property.images.map((img, index) => (
              <div key={index}>
                <img
                  src={img}
                  alt={`${property.title} - ${index + 1}`}
                  className="w-full h-[400px] object-cover rounded-xl shadow-lg"
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Amenities */}
      <div className="max-w-6xl mx-auto py-5">
        <div className="text-center font-bold mb-6" data-aos="fade-up">
          <h1 className="text-2xl md:text-3xl">Property Amenities</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className="flex flex-col items-center text-center"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img src={card.img} alt={card.title} className="w-16 h-16 object-contain mb-3" />
              <h3 className="font-medium text-gray-900 text-sm md:text-base">{card.title}</h3>
            </div>
          ))}
        </div>

        {/* Enquiry Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer"
            data-aos="zoom-in"
          >
            Enquiry Now
          </button>

          {isOpen && (
            <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg w-[90%] md:w-[800px] relative" data-aos="zoom-in">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl cursor-pointer"
                >
                  ✖
                </button>
                <EnquiryForm />
              </div>
            </div>
          )}
        </div>

        {/* YouTube Video */}
        <div className="flex justify-center mt-10" data-aos="fade-up">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/yourVideoIdHere"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-2xl shadow-lg"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;

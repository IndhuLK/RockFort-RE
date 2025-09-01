import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Phone, IndianRupee } from "lucide-react";
import plot1 from "../../assets/Plot1.jpg";
import plot2 from "../../assets/Plot2.jpg";
import Arch from "../../assets/Arch.png";
import road from "../../assets/road.png";
import play from "../../assets/playground.png";
import { FaBullseye, FaEye, FaHandshake } from "react-icons/fa";
import EnquiryForm from "../EnquiryForm";

// Dummy Data
const properties = [
  {
    id: "1",
    title: "1 Cent Land For Sale - Near Porur,    Chennai",
    location: "Chennai",
    price: "10 lak Onwards",
    contact: "+91 98765 43210",
    image: plot1,
  },
  {
    id: "2",
    title: "Modern Apartment",
    location: "Coimbatore",
    price: "₹75 Lakhs",
    contact: "+91 91234 56789",
    image: plot2,
  },
];

const cards = [
  {
    id: 1,
    img: Arch,
    title: "Entrance Arch",
    desc: "We aim to make the property-buying process transparent, supportive, and stress-free by focusing on your unique needs and delivering genuine service.",
  },
  {
    id: 2,
    img: road,
    title: "Concerete Road",
    desc: "We’re working toward building a future where every customer finds value, peace of mind, and satisfaction in their property journey with us.",
  },
  {
    id: 3,
    img: play,
    title: "PlayGround",
    desc: "We don’t just help you buy property—we build lasting relationships through honest advice, full support, and unmatched customer care.",
  },
];
const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="text-center py-20 text-red-600 font-bold text-xl">
        Property Not Found
      </div>
    );
  }

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" font-family">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6">
          {property.title}
        </h1>

        {/* Info Row */}
        <div className="flex justify-between items-center mb-6   font-medium">
          {/* Location */}
          <div className="flex items-center gap-2 text-gray-700 text-md">
            <MapPin size={20} className="text-red-500" />
            Location: {property.location}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 text-lg text-black">
            Price: <IndianRupee size={20} className="text-green-600" />
            {property.price}
          </div>

          {/* Contact */}
          <div
            className="flex items-center gap-2 text-gray-700 text-md cursor-pointer"
            onClick={() => (window.location.href = `tel:${property.contact}`)}
          >
            <Phone size={20} className="text-blue-600" />
            Contact: {property.contact}
          </div>
        </div>

        {/* Main Image */}
        <div className="flex justify-center">
          <img
            src={property.image}
            alt={property.title}
            className="w-full max-w-3xl h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/*Amenities */}
      <div className="max-w-6xl mx-auto py-5">
        <div className="text-center font-bold mb-6">
          <h1 className="text-2xl md:text-3xl ">Property Amenities</h1>
        </div>
        {/* Cards using map */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-green-100 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-green-50 rounded-xl">
                 <img
            src={card.img}
            alt={card.title}
            className="w-8 h-8 object-contain"
          />
                </div>
                <h3 className="font-semibold md:text-lg text-base text-gray-900">
                  {card.title}
                </h3>
              </div>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
        {/* Enquiry Button */}
        <div className="flex justify-center">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-500 mt-10 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer"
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

        {/*Youtube */}
        <div className="flex justify-center mt-10">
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

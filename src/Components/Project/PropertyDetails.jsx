// src/pages/PropertyDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Phone, IndianRupee } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "/src/Config/firebase"; // Adjust path
import EnquiryForm from "../EnquiryForm";
import AOS from "aos";
import "aos/dist/aos.css";
import { Helmet } from "react-helmet"; // <-- Added
import gate from "/src/assets/gate.png";
import roadway from "/src/assets/roadway.gif";
import slide from "/src/assets/slide.gif";
import signpost from "/src/assets/signpost.gif";
import harvesting from "/src/assets/harvesting.png";
import drainage from "/src/assets/drainage.png";
import sewer from "/src/assets/sewer.png";
import brickwall from "/src/assets/brick-wall.png";
import road from "/src/assets/road.png";
import connection from "/src/assets/connection.gif";
import cctv from "/src/assets/cctv.gif";
import park from "/src/assets/park.png";
import field from "/src/assets/field.gif";
import streetlight from "/src/assets/street-light.gif";
import securityguard from "/src/assets/security-guard.gif";


const cards = [
  { id: 1, img: gate, title: "Entrance Arch" },
  { id: 2, img: roadway, title: "Concrete Road" },
  { id: 3, img: slide, title: "PlayGround" },
  { id: 4, img: signpost, title: "Street Signages" },
  { id: 5, img: harvesting, title: "Rain Water Harvesting" },
  { id: 6, img: drainage, title: "Storm Water Drain" },
  { id: 7, img: sewer, title: "Underground Drainage" },
  { id: 8, img: brickwall, title: "Compound Wall" },
  { id: 9, img: road, title: "Walking Road" },
  { id: 10, img: connection, title: "Drinking Water Connection" },
  { id: 11, img: cctv, title: "24 Hours CCTV Camera" },
  { id: 12, img: park, title: "Landscaping and Park" },
  { id: 13, img: field, title: "Multi-Court" },
  {
    id: 14,
    img: streetlight,
    title: "Electricity and Street Light",
  },
  { id: 15, img: securityguard, title: "Security Guard" },
];

const PropertyDetails = () => {
  const { slug } = useParams();
  const [property, setProperty] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const fetchProperty = async () => {
      try {
        const q = query(collection(db, "property"), where("slug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          setProperty(querySnapshot.docs[0].data());
        } else {
          setProperty(null);
        }
      } catch (error) {
        console.error("Error fetching property:", error);
        setProperty(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [slug]);

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  if (!property) {
    return (
      <div className="text-center py-20 text-red-600 font-bold text-xl">
        Property Not Found
      </div>
    );
  }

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
      {/* Dynamic Meta Title & Description */}
      <Helmet>
        <title>{property.metaTitle} | Rockfort Developers</title>
        <meta name="description" content={property.metaDescription} />
      </Helmet>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1
          className="text-3xl font-bold text-center mb-6"
          data-aos="fade-down"
        >
          {property.title}
        </h1>

        <div
          className="flex justify-between items-center mb-6 font-medium"
          data-aos="fade-up"
        >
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
            {property.images?.map((img, index) => (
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
              <img
                src={card.img}
                alt={card.title}
                className="w-16 h-16 object-contain mb-3"
              />
              <h3 className="font-medium text-gray-900 text-sm md:text-base">
                {card.title}
              </h3>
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
              <div
                className="bg-white rounded-lg shadow-lg w-[90%] md:w-[800px] relative"
                data-aos="zoom-in"
              >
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

        {/* YouTube Videos */}
        <div
          className="flex justify-center flex-wrap gap-6 mt-10"
          data-aos="fade-up"
        >
          {property.youtubeVideos?.map((videoId, index) => (
            <iframe
              key={index}
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${videoId}`}
              title={`YouTube video ${index + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-2xl shadow-lg"
            ></iframe>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;

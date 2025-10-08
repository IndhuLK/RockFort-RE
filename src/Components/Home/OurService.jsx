import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Home, Award, Clock, Shield } from "lucide-react";
import shield from "../../assets/shield.png";
import badge from "../../assets/badge.png";
import house from "../../assets/house.png";
import quick from "../../assets/quick.png";
import Education from "../../assets/school.png";
import capital from "../../assets/capital.png";
import investment from "../../assets/investment.png";
import airport from "../../assets/departure.gif";
import smartcity from "../../assets/smart-city.png";
import costs from "../../assets/costs.png";
import it from "../../assets/IT.png";
import factory from "../../assets/factory.png";

const OurService = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    { img: capital, title: "Emerging Capital" },
  { img: airport, title: "Global Gateway" },
  { img: investment, title: "Smart Investment" },
  { img: factory, title: "Industrial Powerhouse" },
  { img: it, title: "Tech Destination" },
  { img: Education, title: "Education Hub" },
  { img: smartcity, title: "Modern City" },
  { img: costs, title: "Affordable Living" },
  ];

  return (
    <div className="font-family">
      <div className="text-center space-y-5 max-w-5xl mx-auto mb-5" data-aos="fade-up">
        <h2 className="md:text-3xl text-xl font-bold">Why Invest in Trichy?</h2>
        <p className="px-4 md:px-20 leading-loose text-gray-600">
          From property search to final possession, we’re with you throughout
          your real estate journey. Our services include home buying assistance,
          property listings, legal documentation support, and personalized
          consultations. We ensure your experience is smooth, secure, and
          rewarding.
        </p>
      </div>

{/*Services */}
      <div className="py-10 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 text-center">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-6 rounded-xl  hover:shadow-lg transition-transform hover:-translate-y-1"
            data-aos="fade-up"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-16 h-16 mb-4 transition-transform duration-300 hover:scale-110"
            />
            <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default OurService;

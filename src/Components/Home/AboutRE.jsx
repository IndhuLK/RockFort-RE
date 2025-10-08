import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Import all images
import commercialBuildings from '../../assets/Image1.jpg';
import apartmentInterior from '../../assets/Image3.jpg';
import clientMeeting from '../../assets/Image2.jpg';
import luxuryHouse from '../../assets/Image1.jpg';
import officeSpace from '../../assets/Image2.jpg';
import documents from '../../assets/Image3.jpg';
import marketAnalysis from '../../assets/Image3.jpg';
import verification from '../../assets/Image2.jpg';
import transparency from '../../assets/Image1.jpg';

const categories = [
  {
    id: 'transparent',
    title: 'Transparent Dealings',
    images: {
      main: transparency,
      secondary: commercialBuildings,
      tertiary: clientMeeting
    }
  },
  {
    id: 'verified',
    title: 'Verified Properties',
    images: {
      main: verification,
      secondary: luxuryHouse,
      tertiary: apartmentInterior
    }
  },
  {
    id: 'local',
    title: 'Local Market Experts',
    images: {
      main: marketAnalysis,
      secondary: officeSpace,
      tertiary: commercialBuildings
    }
  },
  {
    id: 'hassle-free',
    title: 'Hassle-Free Documentation',
    images: {
      main: documents,
      secondary: clientMeeting,
      tertiary: apartmentInterior
    }
  }
];

const AboutRE = () => {
  const [activeCategory, setActiveCategory] = useState('transparent');

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const currentImages = categories.find(cat => cat.id === activeCategory)?.images || categories[0].images;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-family">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Images */}
        <div className="space-y-4" data-aos="zoom-in">
          {/* Main large image */}
          <div className="relative overflow-hidden rounded-2xl shadow-elevated group">
            <img 
              src={currentImages.main}
              alt="Main property showcase"
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          
          {/* Two smaller images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative overflow-hidden rounded-xl shadow-soft group" data-aos="fade-right">
              <img 
                src={currentImages.secondary}
                alt="Secondary property showcase"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-soft group" data-aos="fade-left">
              <img 
                src={currentImages.tertiary}
                alt="Tertiary property showcase"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="space-y-8" data-aos="fade-up">
          <div>
            <h2 className="md:text-3xl text-xl font-bold text-foreground mb-6">
              About Us
            </h2>
            <p className="md:text-base text-sm leading-relaxed text-gray-600">
              With years of experience in the real estate market, we aim to bridge 
              the gap between buyers, sellers, and developers. Our mission is to 
              provide smart, transparent, and reliable property solutions across all 
              categories — residential, commercial, and land.
            </p>
          </div>

          {/* Interactive Category Buttons */}
          <div className="grid grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="200">
            {categories.map((category) => (
              <div
                key={category.id}
                variant={activeCategory === category.id ? "real-estate-active" : "real-estate"}
                size="real-estate"
                onClick={() => setActiveCategory(category.id)}
                className="text-center justify-start font-medium bg-blue-200 cursor-pointer
                rounded-lg hover:text-white hover:bg-green-400 px-2 py-10"
              >
                {category.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutRE;

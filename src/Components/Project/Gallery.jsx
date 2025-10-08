import React, { useEffect } from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

import house1 from "../../assets/house1.jpg";
import house2 from "../../assets/house2.jpg";
import house3 from "../../assets/Image1.jpg";

const images = [
  {
    src: house1,
    title: "Play Ground",
  },
  {
    src: house2,
    title: "Gym Area",
  },
  {
    src: house3,
    title: "Apartment",
  },
  {
    src: house2,
    title: "Club House",
  },
];

// Custom Arrows
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-200 z-10"
  >
    <ChevronLeft size={24} />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-200 z-10"
  >
    <ChevronRight size={24} />
  </button>
);

const Gallery = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const settings = {
    centerMode: true,      // Center active slide
    centerPadding: "60px", // Show part of side slides
    slidesToShow: 1.5,     // Show main + partial next
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    arrows: true,
    dots: false,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <div className="max-w-5xl mx-auto p-6 font-family" data-aos="fade-up">
      <h2 className="text-2xl font-bold text-center mb-6" data-aos="fade-down">
        Gallery
      </h2>

      <Slider {...settings}>
        {images.map((item, i) => (
          <div key={i} className="px-2" data-aos="zoom-in" data-aos-delay={i * 200}>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              {/* Title overlay */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 w-full
                              bg-white/30 backdrop-blur-md text-center shadow text-sm font-medium">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Gallery;

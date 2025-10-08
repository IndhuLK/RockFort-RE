import React, { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaQuoteLeft } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import quote from "../../assets/quote.gif";

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // show 2 at a time (desktop)
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
    customPaging: (i) => (
      <div
        className="w-3 h-3 rounded-full"
        style={{
          background: "gray", // default color
        }}
      />
    ),
    appendDots: (dots) => (
      <div className="font-family">
        <ul className="flex justify-center gap-2 mt-4">
          {dots.map((dot, index) => (
            <li key={index} className="mx-1">
              {React.cloneElement(dot.props.children, {
                style: {
                  ...dot.props.children.props.style,
                  background: dot.props.className.includes("slick-active")
                    ? "#2563eb" // blue for active
                    : "#d1d5db", // gray for inactive
                },
              })}
            </li>
          ))}
        </ul>
      </div>
    ),
  };

  const testimonials = [
    {
      id: 1,
      name: "Divya M",
      text: "From site visits to registration, everything was handled smoothly. They understood my investment goals and helped me make the right decision. Great experience!",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      name: "Arun K",
      text: "The entire home-buying process was seamless. The team was transparent, responsive, and helped me find the perfect plot within my budget. Highly recommend!",
      image:
        "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      id: 3,
      name: "Sneha R",
      text: "Amazing service! They made the process stress-free and were with me at every step until I got the keys to my new home.",
      image:
        "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 4,
      name: "Ravi T",
      text: "Great professionalism and attention to detail. They explained everything clearly and ensured no hidden surprises.",
      image:
        "https://randomuser.me/api/portraits/men/22.jpg",
    },
  ];

  return (
    <div className="font-family overflow-hidden">
      <div className="bg-white py-10 px-4 md:px-10">
        {/* Title */}
        <div className="text-center mb-8" data-aos="fade-up">
          <h2 className="text-2xl md:text-3xl font-bold">
            Hear It from Our Happy Buyers
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            Every story shared here reflects our commitment to making your property journey
            smooth, reliable, and rewarding.
          </p>
        </div>

        {/* Slider */}
        <Slider {...settings}>
          {testimonials.map((t) => (
            <div key={t.id} className="px-10 max-w-4xl mx-auto py-10" data-aos="fade-up">
              <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row items-center relative">
                {/* Quote Icon */}
                <div className="absolute top-4 left-4 bg-blue-600 text-white w-8 h-8 flex items-center justify-center rounded-full">
                  <img src={quote} alt="quote" size={14} className="bg-blue-600"/>
                </div>

                {/* Image */}
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-50 h-50 rounded-lg object-cover mb-4 md:mb-0 md:mr-6"
                />

                {/* Content */}
                <div>
                  <p className="text-gray-700 text-sm mb-4 leading-loose">“{t.text}”</p>
                  <h4 className="text-blue-600 font-semibold text-right">{t.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;


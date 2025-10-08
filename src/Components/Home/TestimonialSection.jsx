import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react"; // optional icons

const testimonials = [
  {
    content:
      "I found my dream villa through this team. The process was smooth and the agents were very helpful from start to finish.",
    name: "Anjali M., Tambaram",
  },
  {
    content:
      "The agents guided me perfectly, and I couldn't be happier with my new home!",
    name: "Ravi K., Trichy",
  },
  {
    content:
      "Professional service and excellent support. Highly recommend for anyone looking to invest in property.",
    name: "Priya S., Chennai",
  },
];

// Custom arrow components
const NextArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer z-10"
    onClick={onClick}
  >
    <ChevronRight className="w-8 h-8 text-gray-700 hover:text-gray-900
     rounded-full hover:bg-gray-200" />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 left-0 transform -translate-y-1/2 cursor-pointer z-10"
    onClick={onClick}
  >
    <ChevronLeft className="w-8 h-8 text-gray-700 hover:text-gray-900
    rounded-full hover:bg-gray-200" />
  </div>
);

const TestimonialSection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <section className="py-12 bg-white text-center relative">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        What Our Clients Say
      </h2>
      <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
        When it comes to real estate, nothing speaks louder than happy clients.
        Discover what they loved about working with us—from smooth transactions
        to quality properties.
      </p>

      <div className="mt-10 max-w-xl mx-auto relative">
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="px-4">
              <p className="text-lg text-gray-800 italic px-4">
                <span className="text-yellow-400 text-2xl mr-1 align-text-top">
                  “
                </span>
                {testimonial.content}
                <span className="text-yellow-400 text-2xl ml-1 align-text-top">
                  ”
                </span>
              </p>

              <h4 className="mt-4 font-semibold text-gray-900">
                {testimonial.name}
              </h4>

              <div className="flex justify-center mt-2">
                {[1, 2, 3, 4, 5].map((star, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-6 h-6 text-yellow-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l2.123 6.54h6.884c.969 0 1.371 1.24.588 1.81l-5.563 4.04 2.122 6.54c.3.922-.755 1.688-1.538 1.118l-5.563-4.04-5.563 4.04c-.783.57-1.838-.196-1.538-1.118l2.122-6.54-5.563-4.04c-.783-.57-.381-1.81.588-1.81h6.884l2.123-6.54z"
                    />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialSection;

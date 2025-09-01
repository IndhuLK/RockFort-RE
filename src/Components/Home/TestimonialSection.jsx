import React from "react";

const testimonials = [
  { img: "https://randomuser.me/api/portraits/men/45.jpg" },
  { img: "https://randomuser.me/api/portraits/women/68.jpg" },
  { img: "https://randomuser.me/api/portraits/women/19.jpg" },
  { img: "https://randomuser.me/api/portraits/men/35.jpg" },
  { img: "https://randomuser.me/api/portraits/women/12.jpg" },
  { img: "https://randomuser.me/api/portraits/men/65.jpg" },
];

const TestimonialSection = () => {
  return (
    <section className="py-12 bg-white text-center">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        What Our Clients Says
      </h2>
      <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
        When it comes to real estate, nothing speaks louder than happy clients.
        Discover what they loved about working with us—from smooth transactions
        to quality properties.
      </p>

      {/* Circle Images */}
      <div className="flex justify-center items-center gap-6 mt-10 flex-wrap">
        {testimonials.map((client, index) => (
          <img
            key={index}
            src={client.img}
            alt={`Client ${index}`}
            className={`rounded-full object-cover border-4 border-white shadow-lg ${
              index === 2
                ? "w-28 h-28 md:w-36 md:h-36"
                : "w-14 h-14 md:w-20 md:h-20"
            }`}
          />
        ))}
      </div>

      {/* Main Testimonial */}
      <div className="mt-8 max-w-xl mx-auto">
        <p className="text-lg text-gray-800 italic">
          <span className="text-blue-500 text-3xl">“</span> I found my dream
          villa through this team. The process was smooth and the agents were
          very helpful from start to finish{" "}
          <span className="text-blue-500 text-3xl">”</span>
        </p>
        <h4 className="mt-4 font-semibold text-gray-900">
          Anjali M., Tambaram
        </h4>

        {/* Star Rating */}
        <div className="flex justify-center mt-2">
          {[1, 2, 3, 4, 5].map((star, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              fill={i < 5 ? "currentColor" : "none"}
              viewBox="0 0 24 24"
              stroke="currentColor"
              className={`w-6 h-6 ${
                i < 5 ? "text-blue-500" : "text-gray-300"
              }`}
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
    </section>
  );
};

export default TestimonialSection;

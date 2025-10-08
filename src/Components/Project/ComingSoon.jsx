import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const comingSoonProjects = [
  {
    id: 1,
    title: "Rockfort Developer",
    description: "2,3 BHK Apartments",
    location: "Gundy Chennai",
    price: "₹ 50 Lac onwards",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Rockfort Developer",
    description: "Indivual Villa 4 BHK",
    location: "Gundy Chennai",
    price: "₹ 80 Lac onwards",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
];

const ComingSoon = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-family">
      {/* Heading */}
      <div className="mb-8" data-aos="fade-right">
        <h2 className="text-2xl md:text-3xl font-bold">
          Coming Soon: Your Future Home
        </h2>
        <p className="text-gray-600 mt-2">
          From thoughtfully planned villas to premium apartments and approved
          plots, our upcoming projects offer something for every dream and
          budget.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {comingSoonProjects.map((project, index) => (
          <div
            key={project.id}
            className="relative rounded-2xl overflow-hidden shadow-lg group"
            data-aos="zoom-in"
            data-aos-delay={index * 200} // stagger effect
          >
            {/* Background Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm">{project.description}</p>
              <p className="text-sm">{project.location}</p>
            </div>

            {/* Price */}
            <div className="absolute bottom-4 right-4 bg-black/50 text-white text-sm px-3 py-1 rounded-md">
              {project.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ComingSoon;

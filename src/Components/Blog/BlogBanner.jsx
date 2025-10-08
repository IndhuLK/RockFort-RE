import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import bannerImg from "../../assets/BlogBanner.jpg";

const BlogBanner = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative w-full h-[500px] flex items-center justify-center font-family">
      {/* Image */}
      <img
        src={bannerImg}
        alt="Property Banner"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 bg-opacity-50"></div>

      {/* Text Content */}
      <div className="absolute z-10 text-center px-4 max-w-3xl">
        <h1
          className="text-2xl md:text-3xl font-bold text-white mb-4"
          data-aos="fade-up"
        >
          Why Location Matters When Buying Property
        </h1>
        <p
          className="text-sm md:text-base text-gray-200 max-w-xl"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Welcome to our knowledge hub—where we break down complex property
          trends, answer your questions, and help you make confident decisions
          about buying, selling, or investing in real estate.
        </p>
      </div>
    </section>
  )
}

export default BlogBanner;

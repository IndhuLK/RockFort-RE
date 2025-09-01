import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import bannerImg from "../../assets/Know.jpg";
import BlogBanner from "../../assets/BlogBanner.jpg";
import Image3 from "../../assets/Image3.jpg";
import Dis from "../../assets/Dis.jpg";
import Img1 from "../../assets/Img1.jpg";
import Img2 from "../../assets/Img2.jpg";
import Img3 from "../../assets/Img3.jpg";
import Img4 from "../../assets/Img4.jpg";
import Img5 from "../../assets/Img5.jpg";
import Img6 from "../../assets/Img6.jpg";

const PropertyKnowledge = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // animation duration & trigger only once
  }, []);

  const popularposts = [
    {
      id: 1,
      title: "Chennai Real Estate Sees 18% Growth in Q2 2025",
      image: Img5,
    },
    {
      id: 2,
      title:
        "Government Announces Reduced Stamp Duty for First-Time Home Buyers",
      image: Img6,
    },
  ];

  const posts = [
    "Why Location Matters When Buying Property",
    "Top 5 Real Estate Investment Tips for 2025",
    "Ongoing vs. Ready-to-Move Projects",
    "Best Emerging Suburbs in Chennai for Property Buyers",
    "First-Time Buyer? Avoid These Common Mistakes",
    "What to Expect in a Site Visit",
  ];

  const blogs = [
    {
      id: 1,
      title: "Why Location Matters When Buying Property",
      date: "August 5, 2025",
      description:
        "Choosing the right location is just as important as the property itself. Discover how location affects your lifestyle, resale value, and long-term investment.",
      image: BlogBanner,
    },
    {
      id: 2,
      title: "Top 5 Real Estate Investment Tips for 2025",
      date: "August 10, 2025",
      description:
        "Here are the top real estate investment tips for 2025 to help you grow your wealth and secure your future.",
      image: Dis,
    },
    {
      id: 3,
      title: "Ongoing vs. Ready-to-Move Projects",
      date: "August 12, 2025",
      description:
        "Should you invest in ongoing projects or ready-to-move homes? We break down the pros and cons for buyers.",
      image: Img1,
    },
    {
      id: 4,
      title: "Best Emerging Suburbs in Chennai for Property Buyers",
      date: "August 12, 2025",
      description:
        "From Guduvanchery to Poonamallee, explore fast-developing localities in Chennai that offer great connectivity, affordability, and appreciation potential",
      image: Img2,
    },
    {
      id: 5,
      title: "First-Time Buyer? Avoid These Common Mistakes",
      date: "August 12, 2025",
      description:
        "Buying your first home? Learn what to watch out for—from missing legal checks to overlooking future needs—so you can buy with confidence.",
      image: Img3,
    },
    {
      id: 6,
      title: "What to Expect in a Site Visit",
      date: "August 12, 2025",
      description:
        "A site visit is more than just looking around. Find out what questions to ask, what documents to request, and how to evaluate the property in person..",
      image: Img4,
    },
  ];

  return (
    <div className="font-family">
      {/* Hero Banner */}
      <section className="relative w-full h-[500px] flex items-center justify-center mb-5">
        <img
          src={bannerImg}
          alt="Property Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute z-10 text-center px-4 max-w-3xl">
          <h1
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            data-aos="fade-up"
          >
            Unlock the Power of Property Knowledge
          </h1>
          <p
            className="text-sm md:text-base text-white max-w-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Welcome to our knowledge hub—where we break down complex property
            trends, answer your questions, and help you make confident decisions
            about buying, selling, or investing in real estate.
          </p>
        </div>
      </section>

      {/* Insights & Tips */}
      <div>
        <div className="text-center py-10 space-y-2">
          <h1
            className="font-bold text-2xl md:text-3xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Real Estate Insights & Property Tips
          </h1>
          <p
            className="text-sm md:text-base text-gray-600 max-w-4xl mx-auto leading-loose"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Stay updated with the latest trends in property buying, investment
            strategies, location guides, and homeownership advice. Whether
            you're a first-time buyer or a seasoned investor, our blog is your
            trusted resource for everything real estate.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Section - Blogs */}
          <div className="md:col-span-2 space-y-6">
            {blogs.length > 0 ? (
              blogs.map((blog, index) => (
                <div
                  key={blog.id}
                  className="bg-white overflow-hidden p-4"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-60 object-cover rounded-lg"
                  />
                  <div className="mt-5">
                    <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
                    <p className="text-gray-500 text-sm mb-4">{blog.date}</p>
                    <p className="text-gray-700 mb-4 leading-loose">
                      {blog.description}
                    </p>
                    <button className="cursor-pointer px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                      Read More
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No blog posts available</p>
            )}
          </div>

          {/* Right Section - Sidebar */}
          <div className="space-y-6">
            {/* Recent Posts */}
            <div
              className="bg-white shadow rounded-lg overflow-hidden"
              data-aos="fade-left"
            >
              <h3 className="text-lg font-semibold p-4">Recent Posts</h3>
              <div className="relative">
                <img
                  src={Image3}
                  alt="Featured Post"
                  className="w-full h-40 object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <p className="text-white text-sm font-medium px-2 text-center">
                    DTCP & RERA – What Every Buyer Should Know
                  </p>
                </div>
              </div>
              <ul className="p-4 space-y-2">
                {posts.map((post, index) => (
                  <li
                    key={index}
                    className="flex items-start text-sm text-gray-700 hover:text-blue-600 cursor-pointer"
                    data-aos="fade-left"
                    data-aos-delay={index * 100}
                  >
                    <span className="w-2 h-2 mt-2 mr-2 rounded-full bg-blue-500"></span>
                    {post}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Comments */}
            <div
              className="bg-white shadow rounded-lg p-4"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <h3 className="text-lg font-semibold mb-4">Recent Comments</h3>
              <p className="text-sm text-gray-500">No comments to show</p>
            </div>

            {/* Popular Posts */}
            <div className="space-y-4" data-aos="fade-left" data-aos-delay="300">
              <h2 className="text-lg font-bold">Popular Posts</h2>
              <div className="space-y-4">
                {popularposts.map((post, index) => (
                  <div
                    key={post.id}
                    className="relative rounded-lg overflow-hidden"
                    data-aos="zoom-in"
                    data-aos-delay={index * 150}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <p className="text-white px-4 text-sm font-medium">
                        {post.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyKnowledge;

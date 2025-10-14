import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { db } from "/src/Config/firebase"; // make sure path is correct
import { collection, getDocs } from "firebase/firestore";

import bannerImg from "../../assets/Know.jpg";
import Image3 from "../../assets/Image3.jpg";
import Img5 from "../../assets/Img5.jpg";
import Img6 from "../../assets/Img6.jpg";

const PropertyKnowledge = () => {
  const [blogs, setBlogs] = useState([]);
  const [popularposts, setPopularPosts] = useState([]);
  const [posts, setPosts] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    fetchBlogs();
  }, []);

  // Fetch blogs from Firebase
  const fetchBlogs = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "blogs"));
      const blogList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBlogs(blogList);

      // Example: latest 2 as popular posts
      setPopularPosts(blogList.slice(0, 2));
      setPosts(blogList.map((b) => b.title));
    } catch (err) {
      console.error("Error fetching blogs:", err);
    }
  };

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
            strategies, location guides, and homeownership advice.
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
                    src={blog.images?.[0] || Image3}
                    alt={blog.title}
                    className="w-full h-60 object-cover rounded-lg"
                  />
                  <div className="mt-5">
                    <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
                    <p className="text-gray-500 text-sm mb-4">
                      {new Date(
                        blog.createdAt?.seconds * 1000
                      ).toLocaleDateString()}
                    </p>
                    <p className="text-gray-700 mb-4 leading-loose">
                      {blog.description}
                    </p>
                    <button
                      onClick={() => {
                        navigate(`/blogs/${blog.slug}`);
                        window.scrollTo({ top: 0 });
                      }}
                      className="cursor-pointer px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No blog posts available</p>
            )}
          </div>

          {/* Right Sidebar */}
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
            {/* Popular Posts */}
            <div
              className="space-y-4"
              data-aos="fade-left"
              data-aos-delay="300"
            >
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
                      src={post.images?.[0] || Image3} // <-- use the first image from the array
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

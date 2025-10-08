import React, { useEffect } from "react";
import bannerImg from "../../assets/aboutHero.jpg";
import Weare from "../../assets/whoweare.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const DrivenWeAre = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="font-family overflow-hidden">
      <section className="relative w-full h-[500px] flex items-center justify-center ">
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
            Built on Trust. Driven by Values
          </h1>
          <p
            className="text-sm md:text-base text-gray-200 max-w-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            With deep market knowledge and a customer-first approach, we’ve
            helped hundreds find their perfect home, plot, or investment.
            Discover the difference a trusted real estate partner can make.
          </p>
        </div>
      </section>

      {/*Who We are */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
        {/*left image */}
        <div data-aos="fade-right">
          <img
            src={Weare}
            alt=""
            className="w-full h-100 rounded-2xl shadow-lg object-cover"
          />
        </div>
        {/*Right side content */}
        <div data-aos="fade-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-6 leading-loose">
            Founded with a passion for helping people find the right home or
            investment, our company brings years of real estate expertise, a
            transparent approach, and deep knowledge of the local market. From
            apartments to independent plots, we deliver trusted solutions for
            every client.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DrivenWeAre;

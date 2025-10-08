import React, { useEffect } from "react";
import { FaBullseye, FaEye, FaHandshake } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import missionImg from "../../assets/mission.gif";
import visionImg from "../../assets/vision.gif";
import promiseImg from "../../assets/handshake.gif";

const cards = [
  {
    id: 1,
    image: missionImg,
    title: "Our Mission",
    desc: "We aim to make the property-buying process transparent, supportive, and stress-free by focusing on your unique needs and delivering genuine service.",
  },
  {
    id: 2,
    image: visionImg,
    title: "Our Vision",
    desc: "We’re working toward building a future where every customer finds value, peace of mind, and satisfaction in their property journey with us.",
  },
  {
    id: 3,
    image: promiseImg,
    title: "Our Promise",
    desc: "We don’t just help you buy property—we build lasting relationships through honest advice, full support, and unmatched customer care.",
  },
];

const BenefitsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="overflow-hidden">
      <section className="max-w-6xl mx-auto px-6 py-10">
        {/* Section Heading */}
        <div className="mb-10">
          <h2
            className="text-2xl md:text-3xl font-bold leading-relaxed"
            data-aos="fade-up"
          >
            Benefits you get when <br /> using our service
          </h2>
          <div
            className="w-16 h-[2px] bg-gray-400 mt-3"
            data-aos="fade-up"
            data-aos-delay="100"
          ></div>
        </div>

        {/* Benefits List */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Item 1 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="font-semibold md:text-lg text-md text-gray-900 mb-2">
              Trusted by 1000+ Clients
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Our clients are our biggest advocates — your satisfaction is our
              success.
            </p>
          </div>

          {/* Item 2 */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="font-semibold md:text-lg text-md text-gray-900 mb-2">
              DTCP & RERA Approved Projects
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Every project is 100% verified, ensuring safe and secure
              investments.
            </p>
          </div>

          {/* Item 3 */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="font-semibold md:text-lg text-md text-gray-900 mb-2">
              End-to-End Assistance
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              From site visits to registration, we’re with you at every step.
            </p>
          </div>
        </div>
      </section>

      {/* What Drives Us Forward */}
      <section className="bg-blue-100 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            data-aos="fade-up"
          >
            What Drives Us Forward
          </h2>
          <p
            className="text-gray-700 max-w-2xl mx-auto mb-10"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            With honesty and clarity, we guide you through every step.
            <br />
            Your real estate journey deserves expert care and support.
          </p>

          {/* Cards using map */}
          <div className="grid md:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className="bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
                data-aos="fade-up"
                data-aos-delay={200 + index * 100}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-15 h-15 flex items-center justify-center bg-blue-100 rounded-xl">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <h3 className="font-semibold md:text-lg text-base text-gray-900">
                    {card.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BenefitsSection;

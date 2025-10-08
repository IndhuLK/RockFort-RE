import React, { useEffect } from "react";
import homeImg from "../../assets/home.jpg"; // replace with your image path
import AOS from "aos";
import "aos/dist/aos.css";

const steps = [
  {
    id: "01",
    title: "Personalized Property Search",
    desc: "We help you find homes or plots that truly match your needs, preferences, and budget—no overwhelming listings, just the right options.",
  },
  {
    id: "02",
    title: "Transparent Process",
    desc: "From paperwork to pricing, we believe in complete clarity. No hidden costs. No surprises. Just honest transactions.",
  },
  {
    id: "03",
    title: "Expert Support at Every Step",
    desc: "Our experienced agents, legal advisors, and support team ensure you're guided throughout—from site visit to key handover.",
  },
];

const BetterWay = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center overflow-hidden font-family">
      {/* Left Side Content */}
      <div data-aos="fade-right">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-snug" data-aos="fade-up">
          Experience a Better Way <br /> to Buy Property
        </h2>

        <div className="space-y-8 relative">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="flex items-start gap-4 relative"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              {/* Number Circle with Line */}
              <div className="relative flex flex-col items-center">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold z-10">
                  {step.id}
                </div>

                {/* Vertical Line (connects circles except last one) */}
                {index < steps.length - 1 && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[2px] h-[calc(100%+5rem)] bg-blue-200 md:h-[calc(100%+4rem)]"></div>
                )}
              </div>

              {/* Text Content */}
              <div>
                <h3 className="md:text-lg text-md font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side Image */}
      <div data-aos="fade-left">
        <img
          src={homeImg}
          alt="Property"
          className="w-full h-[600px] rounded-2xl shadow-lg object-cover"
        />
      </div>
    </section>
  );
};

export default BetterWay;

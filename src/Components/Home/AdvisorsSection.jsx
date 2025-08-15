import React from "react";
import rajesh from "../../assets/Ad1.jpg";
import priya from "../../assets/Ad2.jpg";
import arjun from "../../assets/Ad3.jpg";
import sneha from "../../assets/Ad4.jpg";

const advisors = [
  {
    name: "Mr. Rajesh Kumar",
    role: "Senior Property Consultant",
    exp: "10+ years",
    email: "rajesh@youromail.com",
    img: rajesh,
  },
  {
    name: "Ms. Priya Suresh",
    role: "Property Advisor",
    exp: "7+ years",
    email: "priya@youromail.com",
    img: priya,
  },
  {
    name: "Mr. Arjun Dev",
    role: "Land Investment Specialist",
    exp: "8+ years",
    email: "arjun@youromail.com",
    img: arjun,
  },
  {
    name: "Mrs. Sneha Raghavan",
    role: "Senior Real Estate Consultant",
    exp: "12+ years",
    email: "sneha@youromail.com",
    img: sneha,
  },
];

const AdvisorsSection = () => {
  return (
    <section className="bg-white">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto py-10 px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Your Trusted Property Advisors
        </h2>
        <p className="text-gray-600">
          Get expert assistance from professionals who understand your needs and the market. 
          From site visits to closing deals, our agents ensure a smooth and secure experience.
        </p>
      </div>

      {/* Advisors List */}
      <div className="bg-blue-600 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {advisors.map((advisor, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Image */}
              <img
                src={advisor.img}
                alt={advisor.name}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mb-4 shadow-md"
              />
              {/* Card */}
              <div className="bg-white rounded-lg p-4 shadow text-center w-full">
                <h3 className="font-semibold">{advisor.name}</h3>
                <p className="text-gray-600 text-sm">{advisor.role}</p>
                <p className="text-gray-500 text-sm">{advisor.exp}</p>
                <p className="text-gray-500 text-sm">{advisor.email}</p>
                <a
                  href={`mailto:${advisor.email}`}
                  className="text-blue-500 font-semibold mt-2 inline-block"
                >
                  Contact US
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvisorsSection;

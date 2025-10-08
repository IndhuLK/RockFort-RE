import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import plot1 from '../../assets/Plot1.jpg';
import plot2 from '../../assets/Plot2.jpg';
import plot3 from '../../assets/Plot3.jpg';
import plot4 from '../../assets/Plot4.jpg';
import plot5 from '../../assets/Plot5.jpg';
import plot6 from '../../assets/Plot6.jpg';
import plot7 from '../../assets/Plot7.jpg';
import plot8 from '../../assets/Plot8.jpg';
import plot9 from '../../assets/Plot9.jpg';
import menu from "../../assets/menu.gif";
import price from "../../assets/price.gif";
import check from "../../assets/check.gif";

const StartYourJourney = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const properties = [
    {
      id: 1,
      image: plot1,
      category: "Plots",
      title: "Perupakkam, Chennai",
      size: "1200-1800 sq.ft",
      price: "Starts from ₹8L",
      approval: "DTCP Approved",
    },
    {
      id: 2,
      image: plot2,
      category: "Plots",
      title: "Thoraipakkam, Chennai",
      size: "800-1200 sq.ft",
      price: "Starts from ₹8L",
      approval: "DTCP Approved",
    },
    {
      id: 3,
      image: plot3,
      category: "Plots",
      title: "Injambakkam, Chennai",
      size: "900-1800 sq.ft",
      price: "Starts from ₹8L",
      approval: "DTCP Approved",
    },
    {
      id: 4,
      image: plot4,
      category: "Plots",
      title: "Valasaravakkam, Chennai",
      size: "900-1600 sq.ft",
      price: "Starts from ₹8L",
      approval: "DTCP Approved",
    },
    {
      id: 5,
      image: plot5,
      category: "Plots",
      title: "Perupakkam, Chennai",
      size: "2/3 BHK Rooms",
      price: "Starts from ₹18L",
      approval: "DTCP Approved",
    },
    {
      id: 6,
      image: plot6,
      category: "Plots",
      title: "Perupakkam, Chennai",
      size: "2/3 BHK Rooms",
      price: "Starts from ₹25L",
      approval: "DTCP Approved",
    },
  ];

  return (
    <div className="font-family">
      <div className="items-start md:px-20 px-4 py-10 space-y-5">
        <h1
          className="text-xl md:text-3xl font-bold"
          data-aos="fade-up"
        >
          Start Your Home-Building Journey Here
        </h1>
        <p
          className="text-sm md:text-base max-w-4xl leading-loose text-gray-600"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          From budget-friendly plots to ready-to-move flats and luxurious
          villas, we offer thoughtfully planned properties to match every
          lifestyle and goal.
        </p>
      </div>

      {/* Properties section */}
      <div className="max-w-screen-xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cards */}
        {properties.map((property, index) => (
          <div
            key={property.id}
            className="bg-white rounded-lg shadow-md"
            data-aos="zoom-in"
            data-aos-delay={index * 150} // stagger animation
          >
            {/* Image */}
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <span
                className={`absolute top-2 left-2 text-white px-3 py-1 rounded-full text-sm ${
                  property.category === "Plots"
                    ? "bg-blue-500"
                    : "bg-green-500"
                }`}
              >
                {property.category}
              </span>
            </div>
            {/* Details Section */}
            <div className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">{property.title}</h2>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img src={menu} alt="" className="w-7 h-7" />{" "}
                <p>Plot Size: {property.size}</p>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img src={price} alt="" className="w-7 h-7" />{" "}
                <p>{property.price}</p>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img src={check} alt="" className="w-7 h-7" />{" "}
                <p>{property.approval}</p>
              </div>
            </div>
            {/* Footer Section */}
            <div className="flex justify-between items-center p-4 text-blue-500 ">
              <button className="hover:underline cursor-pointer">View more</button>
              <button className="hover:underline cursor-pointer">Contact</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StartYourJourney;

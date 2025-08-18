import React from "react";
import { Bed, Home, Ruler } from "lucide-react";
import plot1 from '../../assets/Plot1.jpg';
import plot2 from '../../assets/Plot2.jpg';
import plot3 from '../../assets/Plot3.jpg';
import plot4 from '../../assets/Plot4.jpg';
import plot5 from '../../assets/Plot5.jpg';
import plot6 from '../../assets/Plot6.jpg';

const properties = [
  {
    id: 1,
    title: "1 Cent Land For Sale - Near Porur,    Chennai",
    price: "₹30 Lac",
    location: "Porur, Chennai",
    size: "1200 Sq.ft",
    bhk: "2BHK",
    rera: "DTCP",
    image: plot1, // Replace with real images
    badges: ["Plot", "Sale"],
  },
  {
    id: 2,
    title: "1 Cent Land For Sale - Near Vadapalani, Chennai",
    price: "₹25 Lac",
    location: "Vadapalani, Chennai",
    size: "1000 Sq.ft",
    bhk: "3BHK",
    rera: "DTCP",
    image: plot2,
    badges: ["Plot", "Sale"],
  },
  {
    id: 3,
    title: "Luxury Apartments - 2/3 BHK Near Kuduruvancheri, Chennai",
    price: "₹40 Lac",
    location: "Kuduruvancheri, Chennai",
    size: "1500 Sq.ft",
    bhk: "2/3BHK",
    rera: "RERA",
    image: plot3,
    badges: ["Apartment", "Sale"],
  },
  {
    id: 4,
    title: "Individual Villa - 4 BHK Near Pallikaranai, Chennai",
    price: "₹75 Lac",
    location: "Pallikaranai, Chennai",
    size: "2400 Sq.ft",
    bhk: "4BHK",
    rera: "DTCP",
    image: plot4,
    badges: ["Villa", "Sale"],
  },
  {
    id: 5,
    title: "Luxury Apartments - 2/3 BHK Near Tambaram, Chennai",
    price: "₹50 Lac",
    location: "Tambaram, Chennai",
    size: "1600 Sq.ft",
    bhk: "2/3BHK",
    rera: "RERA",
    image: plot5,
    badges: ["Apartment", "Sale"],
  },
  {
    id: 6,
    title: "Individual Villa - 4 BHK Near OMR, Chennai",
    price: "₹80 Lac",
    location: "OMR, Chennai",
    size: "2800 Sq.ft",
    bhk: "4BHK",
    rera: "RERA",
    image: plot6,
    badges: ["Villa", "Sale"],
  },
];

const badgeColors = {
  Plot: "bg-blue-100 text-blue-800",
  Sale: "bg-green-100 text-green-800",
  Apartment: "bg-purple-100 text-purple-800",
  Villa: "bg-pink-100 text-pink-800",
};

const PropertyCard = ({ property }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden 
    hover:shadow-lg transition"
    >
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 left-2 flex gap-2">
  {property.badges.map((badge, index) => (
    <span
      key={index}
      className={`text-xs px-3 py-1 rounded-full shadow ${badgeColors[badge] || "bg-gray-600 text-white"}`}
    >
      {badge}
    </span>
  ))}
</div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg mb-1">
          {property.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{property.location}</p>

        {/* Details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1 ">
            <Ruler className="w-4 h-4 text-blue-600" /> {property.size}
          </div>
          <div className="flex items-center gap-1 ">
            <Bed className="w-4 h-4 text-blue-600" /> {property.bhk}
          </div>
          <div className="flex items-center gap-1">
            <Home className="w-4 h-4 text-blue-600" /> Type
          </div>
          <div>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {property.rera}
            </span>
          </div>
        </div>
        <div className="border w-full text-gray-300"></div>
        {/* Price & Contact */}
        <div className="flex items-center justify-between">
          <p className="font-bold text-lg text-gray-900">{property.price}</p>
          <button className="text-blue-600 font-medium hover:underline cursor-pointer">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
};

const TopRatedProperties = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Top-Rated Properties Just for You
        </h2>
        <p className="text-gray-600 mb-8">
          From premium plots to luxury villas and modern apartments, these
          projects are handpicked for their value, location, and quality. Find
          the one that fits your lifestyle.
        </p>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRatedProperties;

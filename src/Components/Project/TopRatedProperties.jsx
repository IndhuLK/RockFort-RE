// src/components/TopRatedProperties.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ruler } from "lucide-react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "/src/Config/firebase";
import AOS from "aos";
import "aos/dist/aos.css";

const badgeColors = {
  Premium: "bg-yellow-200 text-blue-800",
  Featured: "bg-green-100 text-green-800",
  Most: "bg-purple-100 text-purple-800",
  Villa: "bg-pink-100 text-pink-800",
};

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();

  return (
    <div
      data-aos="fade-up"
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
    >
      {/* Image */}
      <div className="relative">
        {property.images && property.images.length > 0 ? (
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
            No Image
          </div>
        )}

        {property.badges && (
          <div className="absolute top-2 left-2 flex gap-2">
            {property.badges.map((badge, index) => (
              <span
                key={index}
                className={`text-xs px-3 py-1 rounded-full shadow ${
                  badgeColors[badge] || "bg-gray-600 text-white"
                }`}
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg mb-1">
          {property.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{property.location}</p>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1 ">
            <Ruler className="w-4 h-4 text-blue-600" />{" "}
            {property.size || "1200Sq.ft"}
          </div>

          <div>
            <span className="bg-blue-100 text-lg text-gray-900 px-2 py-1 rounded font-bold">
              ₹{property.price}
            </span>
          </div>
        </div>

        <div className="border w-full text-gray-300 mb-3"></div>

        <div className="text-center">
          <button
            onClick={() => {
              navigate(`/property/${property.slug}`);
              setTimeout(() => window.scrollTo(0, 0), 100);
            }}
            className="text-blue-600 font-medium hover:underline cursor-pointer"
          >
            View More
          </button>
        </div>
      </div> 
    </div>
  );
};

const TopRatedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from Firestore
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "property"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProperties(data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-2xl font-bold text-gray-900 mb-2"
          data-aos="fade-right"
        >
          Top-Rated Properties Just for You
        </h2>
        <p className="text-gray-600 mb-8" data-aos="fade-left">
          From premium plots to luxury villas and modern apartments, these
          projects are handpicked for their value, location, and quality.
        </p>

        {/* Loading State */}
        {loading ? (
          <p className="text-center text-gray-500">Loading properties...</p>
        ) : properties.length === 0 ? (
          <p className="text-center text-gray-500">No properties found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TopRatedProperties;

// src/components/StartYourJourney.jsx
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "/src/Config/firebase"; // ✅ Ensure correct path
import { useNavigate } from "react-router-dom";
import menu from "../../assets/menu.gif";
import price from "../../assets/price.gif";
import check from "../../assets/check.gif";

const StartYourJourney = () => {
  const [properties, setProperties] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    fetchProperties();
  }, []);

  // ✅ Fetch data from Firebase
  const fetchProperties = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "property"));
      const propertyList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProperties(propertyList);
    } catch (error) {
      console.error("Error fetching properties: ", error);
    }
  };

  return (
    <div className="font-family">
      <div className="items-start md:px-20 px-4 py-10 space-y-5">
        <h1 className="text-xl md:text-3xl font-bold" data-aos="fade-up">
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
        {properties.length > 0 ? (
          properties.map((property, index) => (
            <div
              key={property.id}
              className="bg-white rounded-lg shadow-md"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              {/* ✅ Image (if uploaded or URL) */}
              <div className="relative">
                {property.images && property.images.length > 0 ? (
                  <img
                    src={property.images[0].preview || property.images[0]}
                    alt={property.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
                <span className="absolute top-2 left-2 text-white px-3 py-1 rounded-full text-sm bg-blue-500">
                  Property 
                </span>
              </div>

              {/* ✅ Details */}
              <div className="p-4 space-y-2">
                 <p> {property.title || "No Title"}</p>
              

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <img src={menu} alt="" className="w-7 h-7" />
                  
                  <h2 className="text-lg font-semibold">
                  {property.location || "Unknown Location"}
                </h2>
                </div>

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <img src={price} alt="" className="w-7 h-7" />
                  <p>Price: ₹{property.price || "N/A"}</p>
                </div>

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <img src={check} alt="" className="w-7 h-7" />
                  <p>Contact: {property.contact || "Not Provided"}</p>
                </div>
              </div>

              {/* ✅ Footer */}
              <div className="flex justify-between items-center p-4 text-blue-500">
                <button onClick={() => {
              navigate(`/property/${property.slug}`);
              setTimeout(() => window.scrollTo(0, 0), 100);
            }}
            className="hover:underline cursor-pointer">
                  View more
                </button>
                <a href="/contact">
                <button className="hover:underline cursor-pointer">
                  Contact
                </button></a>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-3">
            No properties found. Add one in the Property Management Dashboard.
          </p>
        )}
      </div>
    </div>
  );
};

export default StartYourJourney;

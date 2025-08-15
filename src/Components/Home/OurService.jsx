import React from "react";
import { Home, Award, Clock, Shield } from "lucide-react";

const OurService = () => {
  return (
    <div className="font-family">
      <div className="text-center space-y-5 max-w-5xl mx-auto mb-5">
        <h2 className="md:text-3xl text-xl font-bold ">Our Services</h2>
        <p className="px-4 md:px-20 leading-loose text-gray-600">
          From property search to final possession, we’re with you throughout
          your real estate journey. Our services include home buying assistance,
          property listings, legal documentation support, and personalized
          consultations. We ensure your experience is smooth, secure, and
          rewarding.
        </p>
      </div>

      {/*Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
        
        {/* Card 1 */}
        <div className="flex items-start p-6 border border-blue-400 rounded-lg shadow-md 
        hover:shadow-lg transition">
          <Home className="w-10 h-10 text-blue-500 mr-4" />
          <div>
            <h3 className="font-semibold text-lg mb-2">Affordable Property Tax</h3>
            <p className="text-gray-600">
              Get expert help with clear, budget-friendly tax calculations and guidance.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex items-start p-6 bg-blue-50 rounded-lg shadow-md
         hover:shadow-lg transition">
          <Award className="w-10 h-10 text-blue-500 mr-4" />
          <div>
            <h3 className="font-semibold text-lg mb-2">Quality You Can Trust</h3>
            <p className="text-gray-600">
              Every home is inspected and built to meet the highest construction standards.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex items-start p-6 bg-blue-50 rounded-lg shadow-md hover:shadow-lg transition">
          <Clock className="w-10 h-10 text-blue-500 mr-4" />
          <div>
            <h3 className="font-semibold text-lg mb-2">Fast & Easy Process</h3>
            <p className="text-gray-600">
              From property search to paperwork, we make every step simple and hassle-free.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="flex items-start p-6 border border-blue-400 rounded-lg shadow-md
         hover:shadow-lg transition">
          <Shield className="w-10 h-10 text-blue-500 mr-4 text-center" />
          <div>
            <h3 className="font-semibold text-lg mb-2">Secure Your Property</h3>
            <p className="text-gray-600">
              We offer property insurance plans that guard against risks and give you peace of mind.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurService;

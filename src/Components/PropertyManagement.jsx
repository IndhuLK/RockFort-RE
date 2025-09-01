import React, { useState } from "react";
import { Edit, Trash2, AlertTriangle } from "lucide-react";

const PropertyManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [properties, setProperties] = useState([
    {
      name: "Luxury Villa",
      image: "https://via.placeholder.com/50",
      type: "Villa",
      size: 5,
      status: "Available",
      location: "Los Angeles, CA",
    },
    {
      name: "2 BHK Apartment",
      image: "https://via.placeholder.com/50",
      type: "Apartment",
      size: 2,
      status: "Low availability",
      location: "New York, NY",
    },
    {
      name: "Beachfront House",
      image: "https://via.placeholder.com/50",
      type: "House",
      size: 3,
      status: "Available",
      location: "Miami, FL",
    },
  ]);

  const filteredProperties = properties.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (index) => {
    const updated = properties.filter((_, i) => i !== index);
    setProperties(updated);
  };

  const handleEdit = (index) => {
    alert(`Edit property: ${properties[index].name}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Property Management</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          + Add Property
        </button>
      </div>

      {/* Alert */}
      <div className="bg-green-100 text-green-700 px-4 py-3 rounded mb-4 flex items-center gap-2">
        <AlertTriangle size={18} className="text-green-700" />
        <span>Low availability alert: Some properties have less than 3 units.</span>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search Properties"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 border rounded px-4 py-2 shadow-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">Property Name</th>
              <th className="p-3">Image</th>
              <th className="p-3">Type</th>
              <th className="p-3">Units</th>
              <th className="p-3">Status</th>
              <th className="p-3">Location</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProperties.map((property, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3">{property.name}</td>
                <td className="p-3">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-12 h-12 rounded object-cover"
                  />
                </td>
                <td className="p-3">{property.type}</td>
                <td className="p-3">{property.size}</td>
                <td
                  className={`p-3 ${
                    property.status === "Low availability"
                      ? "text-red-600 font-semibold"
                      : "text-green-600"
                  }`}
                >
                  {property.status}
                </td>
                <td className="p-3">{property.location}</td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => handleEdit(index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4 gap-2">
        <button className="px-3 py-1 border rounded hover:bg-gray-100">&lt;</button>
        <button className="px-3 py-1 border rounded bg-green-600 text-white">1</button>
        <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
        <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
        <button className="px-3 py-1 border rounded hover:bg-gray-100">&gt;</button>
      </div>
    </div>
  );
};

export default PropertyManagement;

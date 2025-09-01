import React, { useState, useEffect } from "react";
import {
  Building,
  Users,
  Edit,
  Trash2,
  Home,
  LayoutDashboard,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [properties, setProperties] = useState([]);
  const [allProperties, setAllProperties] = useState([]); // ✅ For search
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [editingProperty, setEditingProperty] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const rowsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (isAdmin !== "true") {
      navigate("/admin-login");
    }

    const storedProperties = JSON.parse(
      localStorage.getItem("rockfortProperties") || "[]"
    );
    setProperties(storedProperties);
    setAllProperties(storedProperties);

    const savedInquiries = JSON.parse(
      localStorage.getItem("propertyInquiries") || "[]"
    );
    setInquiries(savedInquiries);

    setUsers([
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        phone: "98765 43210",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        phone: "98765 43211",
      },
    ]);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  const handleDeleteProperty = (index) => {
    const updatedProperties = properties.filter((_, i) => i !== index);
    setProperties(updatedProperties);
    setAllProperties(updatedProperties);
    localStorage.setItem(
      "rockfortProperties",
      JSON.stringify(updatedProperties)
    );
    alert("Property has been deleted.");
  };

  const handleEditProperty = (property, index) => {
    setEditingProperty(index);
    setEditForm({ ...property });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    const updatedList = [...properties];
    updatedList[editingProperty] = { ...editForm };
    setProperties(updatedList);
    setAllProperties(updatedList);
    localStorage.setItem("rockfortProperties", JSON.stringify(updatedList));
    setIsEditDialogOpen(false);
    alert("Property updated successfully.");
  };

  const handleCancelEdit = () => {
    setIsEditDialogOpen(false);
    setEditingProperty(null);
    setEditForm({});
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (!query) {
      setProperties(allProperties);
    } else {
      const filtered = allProperties.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.propertyName.toLowerCase().includes(query.toLowerCase()) ||
          p.location.toLowerCase().includes(query.toLowerCase())
      );
      setProperties(filtered);
    }
  };

  const handleAddProperty = () => {
    const name = prompt("Enter Owner Name:");
    const propertyName = prompt("Enter Property Name:");
    const mobile = prompt("Enter Mobile Number:");
    const email = prompt("Enter Email:");
    const location = prompt("Enter Location:");
    const date = new Date().toLocaleDateString();

    if (name && propertyName && mobile && email && location) {
      const newProperty = { name, propertyName, mobile, email, location, date };
      const updatedList = [...properties, newProperty];
      setProperties(updatedList);
      setAllProperties(updatedList);
      localStorage.setItem("rockfortProperties", JSON.stringify(updatedList));
    }
  };

  const totalPages = Math.ceil(properties.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedProperties = properties.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const stats = {
    totalProperties: properties.length,
    totalUsers: users.length,
  };

  return (
    <div className="flex flex-col min-h-screen font-family">
      {/* ✅ Top Navbar */}
      <div className="flex justify-between items-center bg-white shadow p-4">
        <h1 className="text-2xl font-bold text-blue-900">Rockfort Admin</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="flex flex-1">
        {/* ✅ Sidebar */}
        <div
          className={`${
            isSidebarOpen ? "w-64" : "w-20"
          } bg-blue-900 text-white flex flex-col transition-all duration-300`}
        >
          <div className="flex items-center justify-between p-4">
            {isSidebarOpen && <h1 className="text-xl font-bold">Menu</h1>}
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu size={24} />
            </button>
          </div>
          <nav className="mt-5 flex flex-col space-y-2">
            <button
              onClick={() => setActivePage("dashboard")}
              className={`flex items-center gap-3 p-3 hover:bg-blue-700 ${
                activePage === "dashboard" ? "bg-blue-700" : ""
              }`}
            >
              <LayoutDashboard />
              {isSidebarOpen && "Dashboard"}
            </button>
            <button
              onClick={() => setActivePage("properties")}
              className={`flex items-center gap-3 p-3 hover:bg-blue-700 ${
                activePage === "properties" ? "bg-blue-700" : ""
              }`}
            >
              <Home />
              {isSidebarOpen && "Property Management"}
            </button>
          </nav>
        </div>

        {/* ✅ Main Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-100">
          {/* ✅ Dashboard */}
          {activePage === "dashboard" && (
            <div>
              <h2 className="text-2xl font-bold mb-5">Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {[
                  {
                    label: "Total Properties",
                    value: stats.totalProperties,
                    icon: <Building />,
                    color: "text-blue-600",
                  },
                  {
                    label: "Total Users",
                    value: stats.totalUsers,
                    icon: <Users />,
                    color: "text-green-600",
                  },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-white shadow rounded-lg p-6 text-center"
                  >
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <h3 className="text-lg font-semibold">{stat.label}</h3>
                    <p className={`text-3xl font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              {/* ✅ Properties Table */}
              <div className="bg-white shadow rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">Properties</h3>
                {properties.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Home className="mx-auto mb-4" size={40} />
                    No properties listed yet
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="p-2 text-left">Name</th>
                            <th className="p-2 text-left">Property Name</th>
                            <th className="p-2 text-left">Size</th>
                            <th className="p-2 text-left">Price</th>
                            <th className="p-2 text-left">Contact</th>
                            <th className="p-2 text-left">Location</th>
                            <th className="p-2 text-left">Description</th>
                            <th className="p-2 text-left">Inquired By</th>
                            <th className="p-2 text-left">Edits</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedProperties.map((property, index) => {
                            const buyers = inquiries.filter(
                              (inq) => inq.propertyName === property.name
                            );
                            return (
                              <tr key={index} className="border-b">
                                <td className="p-2">{property.name}</td>
                                <td className="p-2">{property.Propertyname}</td>
                                <td className="p-2">{property.size}</td>
                                <td className="p-2 text-green-600">
                                  {property.price}
                                </td>
                                <td className="p-2">{property.contact}</td>
                                <td className="p-2">{property.location}</td>
                                <td className="p-2">{property.description}</td>
                                <td className="p-2">
                                  {buyers.length > 0
                                    ? buyers.map((b, i) => (
                                        <div key={i}>
                                          {b.name} ({b.mobile})
                                        </div>
                                      ))
                                    : "—"}
                                </td>
                                <td className="p-2 flex gap-2">
                                  <button
                                    onClick={() =>
                                      handleEditProperty(
                                        property,
                                        startIndex + index
                                      )
                                    }
                                    className="text-blue-600"
                                  >
                                    <Edit size={16} />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleDeleteProperty(startIndex + index)
                                    }
                                    className="text-red-600"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex justify-center items-center gap-2 mt-4">
                        {Array.from({ length: totalPages }, (_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 rounded text-sm ${
                              currentPage === i + 1
                                ? "bg-green-800 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* ✅ Property Inquiries Table */}
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Property Enquires</h3>
                {inquiries.length === 0 ? (
                  <p>No inquiries yet.</p>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="p-2 text-left">Name</th>
                            <th className="p-2 text-left">Email</th>
                            <th className="p-2 text-left">Mobile</th>
                            <th className="p-2 text-left">Property</th>
                            <th className="p-2 text-left">Location</th>
                            <th className="p-2 text-left">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedInquiries.map((inq, idx) => (
                            <tr key={idx} className="border-b">
                              <td className="p-2">{inq.name}</td>
                              <td className="p-2">{inq.email}</td>
                              <td className="p-2">{inq.mobile}</td>
                              <td className="p-2">{inq.propertyName}</td>
                              <td className="p-2">{inq.location}</td>
                              <td className="p-2">{inq.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {inquiriesTotalPages > 1 && (
                      <div className="flex justify-center items-center gap-2 mt-4">
                        {Array.from({ length: inquiriesTotalPages }, (_, i) => (
                          <button
                            key={i}
                            onClick={() => setInquiriesPage(i + 1)}
                            className={`px-3 py-1 rounded text-sm ${
                              inquiriesPage === i + 1
                                ? "bg-green-800 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* ✅ Property Management */}
          {activePage === "properties" && (
            <div>
              <h2 className="text-2xl font-bold mb-5">Property Management</h2>
              <div className="flex justify-between items-center mb-6">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search property..."
                  className="border rounded px-4 py-2 w-1/3"
                />
                <button
                  className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
                  onClick={handleAddProperty}
                >
                  + Add Property
                </button>
              </div>

              <div className="bg-white shadow rounded-lg p-4">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="p-2">Name</th>
                        <th className="p-2">Property</th>
                        <th className="p-2">Mobile</th>
                        <th className="p-2">Email</th>
                        <th className="p-2">Location</th>
                        <th className="p-2">Date</th>
                        <th className="p-2">Edits</th>
                      </tr>
                    </thead>
                    <tbody>
                      {properties.length === 0 ? (
                        <tr>
                          <td
                            colSpan="7"
                            className="text-center py-4 text-gray-500"
                          >
                            No properties available
                          </td>
                        </tr>
                      ) : (
                        paginatedProperties.map((property, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-2">{property.name}</td>
                            <td className="p-2">{property.propertyName}</td>
                            <td className="p-2">{property.mobile}</td>
                            <td className="p-2">{property.email}</td>
                            <td className="p-2">{property.location}</td>
                            <td className="p-2">{property.date}</td>
                            <td className="p-2 flex gap-3">
                              <button
                                onClick={() =>
                                  handleEditProperty(
                                    property,
                                    startIndex + index
                                  )
                                }
                                className="text-blue-600"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() =>
                                  handleDeleteProperty(startIndex + index)
                                }
                                className="text-red-600"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-4">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 rounded text-sm ${
                        currentPage === i + 1
                          ? "bg-green-800 text-white"
                          : "bg-gray-200 hover:bg-gray-300"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ✅ Edit Modal */}
      {isEditDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded shadow max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Edit Property</h2>
            <div className="space-y-4">
              {["name", "propertyName", "mobile", "email", "location"].map(
                (field) => (
                  <input
                    key={field}
                    type="text"
                    value={editForm[field] || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm, [field]: e.target.value })
                    }
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    className="w-full border p-2 rounded text-sm"
                  />
                )
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={handleCancelEdit}
                  className="px-4 py-2 border rounded text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;

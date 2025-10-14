import React, { useState, useEffect } from "react";
import {
  Building,
  Users,
  Edit,
  Trash2,
  Home,
  LayoutDashboard,
  Menu,
  FilePlus2,
  Plus,
  HousePlus,
  LayoutPanelLeft,
  CircleFadingPlus,
  Notebook,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import PropertyManagement from "./PropertyManagement";
import AddBlog from "./AddBlog";
import AllBlogs from "./AllBlogs";

const Admin = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [showPropertiesSubmenu, setShowPropertiesSubmenu] = useState(false);
  const [showBlogsSubmenu, setShowBlogsSubmenu] = useState(false);

  const [properties, setProperties] = useState([]);
  const [allProperties, setAllProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [editingProperty, setEditingProperty] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const rowsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const inquiriesRowsPerPage = 5;
  const [inquiriesPage, setInquiriesPage] = useState(1);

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
      alert("Property added successfully.");
    }
  };

  const totalPages = Math.ceil(properties.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedProperties = properties.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const inquiriesTotalPages = Math.ceil(
    inquiries.length / inquiriesRowsPerPage
  );
  const inquiriesStartIndex = (inquiriesPage - 1) * inquiriesRowsPerPage;
  const paginatedInquiries = inquiries.slice(
    inquiriesStartIndex,
    inquiriesStartIndex + inquiriesRowsPerPage
  );

  const stats = {
    totalProperties: properties.length,
    totalUsers: users.length,
  };

  return (
    <div className="flex flex-col min-h-screen font-family">
      {/* Top Navbar */}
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
        {/* Sidebar */}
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

            {/* Properties Menu */}
            <div>
              <button
                onClick={() => setShowPropertiesSubmenu(!showPropertiesSubmenu)}
                className={`flex items-center justify-between gap-3 p-3 w-full hover:bg-blue-700 ${
                  activePage.includes("property") ? "bg-blue-700" : ""
                }`}
              >
                <span className="flex items-center gap-3">
                  <Home />
                  {isSidebarOpen && "Properties"}
                </span>
                {isSidebarOpen && (
                  <span>{showPropertiesSubmenu ? "▲" : "▼"}</span>
                )}
              </button>
              {showPropertiesSubmenu && isSidebarOpen && (
                <div className="ml-8 flex flex-col gap-1 text-sm">
                  <button
                    onClick={() => setActivePage("add-property")}
                    className={`p-2 hover:bg-blue-800 text-left ${
                      activePage === "add-property" ? "bg-blue-800" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <HousePlus /> Add Property
                    </div>
                  </button>
                  <button
                    onClick={() => setActivePage("properties")}
                    className={`p-2 hover:bg-blue-800 text-left ${
                      activePage === "properties" ? "bg-blue-800" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <LayoutPanelLeft /> Property Management
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Blogs Menu */}
            <div>
              <button
                onClick={() => setShowBlogsSubmenu(!showBlogsSubmenu)}
                className={`flex items-center justify-between gap-3 p-3 w-full hover:bg-blue-700 ${
                  activePage.includes("blog") ? "bg-blue-700" : ""
                }`}
              >
                <span className="flex items-center gap-3">
                  <FilePlus2 />
                  {isSidebarOpen && "Blogs"}
                </span>
                {isSidebarOpen && <span>{showBlogsSubmenu ? "▲" : "▼"}</span>}
              </button>
              {showBlogsSubmenu && isSidebarOpen && (
                <div className="ml-8 flex flex-col gap-1 text-sm">
                  <button
                    onClick={() => setActivePage("add-blog")}
                    className={`p-2 hover:bg-blue-800 text-left ${
                      activePage === "add-blog" ? "bg-blue-800" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CircleFadingPlus /> Add Blog
                    </div>
                  </button>
                  <button
                    onClick={() => setActivePage("blog-management")}
                    className={`p-2 hover:bg-blue-800 text-left ${
                      activePage === "blog-management" ? "bg-blue-800" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Notebook /> Blog Management
                    </div>
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-100">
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
            </div>
          )}

          {activePage === "add-property" && <PropertyManagement />}

          {activePage === "properties" && <PropertyManagement />}
          {activePage === "add-blog" && <AddBlog />}
          {activePage === "blog-management" && <AllBlogs />}
        </div>
      </div>

      {/* Edit Modal */}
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

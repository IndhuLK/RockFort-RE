import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home/Home";
import Blogs from "./Components/Blog/Blogs";
import Footer from "./Components/Footer";
import Aboutus from "./Components/About.jsx/Aboutus";
import ContactUs from "./Components/Contact/ContactUs";
import Project from "./Components/Project/Project";
import PropertyKnowledge from "./Components/Blog/PropertyKnowledge";
import PropertyDetails from "./Components/Project/PropertyDetails";
import Admin from "./Components/Admin";
import AdminLogin from "./Components/AdminLogin";
import PropertyManagement from "./Components/PropertyManagement";
import ProtectedRoute from "./Components/ProtectedRoute";
import BlogContent from "./Components/Blog/BlogContent";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogContent />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/property/:slug" element={<PropertyDetails />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/property-management" element={<PropertyManagement />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

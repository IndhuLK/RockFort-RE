import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from './Components/Home/Home';
import Blogs from './Components/Blog/Blogs';
import Footer from './Components/Footer';
import Aboutus from './Components/About.jsx/Aboutus';
import ContactUs from './Components/Contact/ContactUs';
import Project from './Components/Project/Project';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/"  element={<Home />} />
      <Route path="/blogs"  element={<Blogs />} />
      <Route path="/about"  element={<Aboutus />} />
      <Route path="/contact"  element={<ContactUs />} />
      <Route path="/projects"  element={<Project />} />
    </Routes>
    <Footer />
    </BrowserRouter>
   </div>
  )
}

export default App

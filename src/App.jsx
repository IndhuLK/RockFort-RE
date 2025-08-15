import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from './Components/Home/Home';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/"  element={<Home />} />
    </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App

import React from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Location from "./components/Location";
import Contact from "./components/Contact";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="text-lg md:text-xl">
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="location" element={<Location />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        
      </Routes>
    </div>
  );
};

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import ImageViewer from "./components/ImageViewer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ScrollToTop from "./components/ScrollToTop";


import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop /> 
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/image-viewer" element={<ImageViewer />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />


     
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;



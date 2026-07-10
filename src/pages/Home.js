


import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="page home">
      <div className="hero">
         <h2>Welcome to NikhaaR</h2> 

        
        <h4>Expert Skin & Beauty Solutions by Dr. Nikhat Ansari</h4>
        <p>
          “Where nature meets elegance — discover beauty that blooms from within.”
        </p>
        <Link to="/products">
          <button className="shop-btn">Shop Now 💖</button>
        </Link>
      </div>

      <div className="card-grid">
        <Link to="/products#facecream" className="card">
          <img src="/images/skin_brightening5.jpg" alt="Face" className="card-img" />
          <div className="card-body">Face</div>
        </Link>

        <Link to="/products#haircare" className="card">
          <img src="/images/herbal_hair_growth_shampoo1.jpg" alt="Hair" className="card-img" />
          <div className="card-body">Hair</div>
        </Link>

        <Link to="/products#bathsoaps" className="card">
          <img src="/images/heart_soap1.jpg" alt="Soap" className="card-img" />
          <div className="card-body">Soap</div>
        </Link>

        <Link to="/products#perfumes" className="card">
          <img src="/images/cream_perfume_oud1.jpg" alt="Perfume" className="card-img" />
          <div className="card-body">Perfume</div>
        </Link>

        <Link to="/products#serums" className="card">
          <img src="/images/korean_serum1.jpg" alt="Serum" className="card-img" />
          <div className="card-body">Serum</div>
        </Link>

        <Link to="/products#facewash" className="card">
          <img src="/images/saffron2.jpg" alt="Face Wash" className="card-img" />
          <div className="card-body">Face Wash</div>
        </Link>

        <Link to="/products#lip" className="card">
          <img src="/images/lip_light1.jpg" alt="Body" className="card-img" />
          <div className="card-body">Lip</div>
        </Link>

        <Link to="/products#bodycare" className="card">
          <img src="/images/deep_moisturizer1.jpg" alt="Body" className="card-img" />
          <div className="card-body">Body</div>
        </Link>
      </div>
    </div>
  );
}

export default Home;

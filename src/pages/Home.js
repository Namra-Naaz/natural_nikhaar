import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page home">
      <div className="hero">
        <h2>Welcome to Nikhaar 🌸</h2>
        <p>“Where nature meets elegance — discover beauty that blooms from within.”</p>
        <Link to="/products">
          <button className="shop-btn">Shop Now 💖</button>
        </Link>
      </div>
      
    </div>
    
  );
}

export default Home;

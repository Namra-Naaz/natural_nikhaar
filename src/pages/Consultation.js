
import React from "react";
import "./Consultation.css";
import t1 from "./treatment1.jpg";
import t2 from "./treatment2.jpg";

function Consultation() {
  return (
    <div className="consult-container">
      
      <h2 className="consult-title">Natural NikhaaR✨</h2>
<p className="consult-tagline">Premium Beauty Care For Your Natural Glow</p>
      <p className="consult-text">
        Experience premium beauty treatments designed to bring out your natural
        glow. From relaxing facials to advanced skin care – we offer everything
        your skin deserves.
      </p>

      {/* Treatment Images */}
      <div className="treatment-gallery">
        <img src={t1} alt="Treatment 1" />
        <img src={t2} alt="Treatment 2" />
      </div>

      {/* Consultation CTA */}
      <div className="cta-box">
        <h3>Book Your Consultation 💌</h3>
        <p>Get personalized skin treatment advice tailored for you.</p>

        <a
          href="https://wa.me/918975937796"
          className="cta-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp
        </a>
      </div>


    </div>
  );
}

export default Consultation;

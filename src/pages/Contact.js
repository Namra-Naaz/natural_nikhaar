
import React from "react";
import "./Contact.css"; // create this file for styling
import Consultation from "./Consultation";

function Contact() {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Natural NikhaaR </h2>
      <p className="byline">By Dr. Nikhat Ansari</p>

      <p className="contact-subtitle">
        We’d love to hear from you! You can reach us through our social media
        links or fill out the form below.
      </p>

      {/* Social Media Section */}
      <div className="social-section">
        <a
          href=" https://www.instagram.com/naturalnikhaar?igsh=MWdweDk3N3Z3NDh6OQ== "
          target="_blank"
          className="social-card instagram"
        >
         
          <span>Instagram</span>
        </a>

        <a
          href="https://www.facebook.com/share/17BZh7jSYw/"
          target="_blank"
          className="social-card facebook"
        >
         
          <span>Facebook</span>
        </a>

        <a href="mailto:drnikhatofficialteam@gmail.com " className="social-card email">
          
          <span>Email Us</span>
        </a>

        <a
          href="https://www.instagram.com/learn.with.drnikhat?igsh=Ymdwd3M3MTg1MXE1"
          target="_blank"
          className="social-card website"
        >
         
          <span>Dr. Nikhat Ansari</span>
        </a>
      </div>
      <p></p>
  <Consultation />
      
    </div>
  );
}

export default Contact;

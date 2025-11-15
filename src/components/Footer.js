import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Nikhaar</h2>
        <p className="footer-quote">
          “Glow begins with self-care — bring out your inner beauty with Nikhaar.”
        </p>

        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>

        <p className="footer-bottom">
          Made with <FaHeart className="heart" /> by <strong>Nikhaar</strong> | © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

export default Footer;

// import React from "react";
// import "./Footer.css";
// import "../pages/PrivacyPolicy.js"

// import { FaFacebookF, FaInstagram, FaTwitter, FaHeart } from "react-icons/fa";

// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="footer-content">
//         <h2 className="footer-logo">NikhaaR</h2>
//         <p className="footer-quote">
//           “Glow begins with self-care — bring out your inner beauty with NikhaaR.”
//         </p>

//         <div className="social-icons">
//           <a href="https://www.facebook.com/share/17BZh7jSYw/" target="_blank" rel="noreferrer">
//             <FaFacebookF />
//           </a>
//           <a href="https://www.instagram.com/naturalnikhaar?igsh=MWdweDk3N3Z3NDh6OQ==" target="_blank" rel="noreferrer">
//             <FaInstagram />
//           </a>
          
//         </div>

//        {/* ➤ ADD THIS SECTION */}
//         <div className="footer-link">
//           <a href="/privacy-policy" 
//           style={{textDecoration: "none", }}
//           >Privacy Policy</a>
//         </div>


//         <p className="footer-bottom">
//           Home Crafted with <FaHeart className="heart" /> by <strong>NikhaaR</strong> | © {new Date().getFullYear()}
//         </p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;

import React from "react";
import "./Footer.css";
import "../pages/PrivacyPolicy.js"

import { FaFacebookF, FaInstagram, FaTwitter, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Natural NikhaaR</h2>

        <p className="footer-quote">
          “Glow begins with self-care — embrace your natural beauty.”
        </p>

        <div className="social-icons">
          <a 
            href="https://www.facebook.com/share/17BZh7jSYw/" 
            target="_blank" 
            rel="noreferrer"
          >
            <FaFacebookF />
          </a>
          <a 
            href="https://www.instagram.com/naturalnikhaar?igsh=MWdweDk3N3Z3NDh6OQ==" 
            target="_blank" 
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </div>

        {/* ➤ Privacy Policy Link */}
        <div className="footer-link">
          <a 
            href="/privacy-policy" 
            style={{ textDecoration: "none" }}
          >
            Privacy Policy
          </a>
        </div>

        <p className="footer-bottom">
          Crafted with <FaHeart className="heart" /> by <strong>NikhaaR</strong> | © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

export default Footer;


import React from "react";

function Contact() {
  return (
    <div className="contact">
      <h2>Contact Nikhaar 💌</h2>
      <p>We’d love to hear from you! Please fill out our Google Form below.</p>
      <iframe
        src="https://forms.gle/your-google-form-link"
        title="Contact Form"
        width="90%"
        height="500"
      ></iframe>
    </div>
  );
}

export default Contact;

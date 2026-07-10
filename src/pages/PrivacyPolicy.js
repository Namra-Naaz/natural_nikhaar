import React from "react";
import "./PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <div className="privacy-container">

      <h2 className="privacy-title">Privacy, Shipping, Return & Terms</h2>

      {/* ⭐ 1. Privacy Policy */}
      <h3>⭐ 1. Privacy Policy</h3>
      <p>
        We value your privacy. Natural NikhaaR collects your basic information
        such as name, email, phone number, and address only for processing orders
        and providing better services.
      </p>

      <p>
        We do not share, sell, or misuse your personal data. Your information is
        stored securely and used only for communication and delivery purposes.
      </p>

      <p>
        By using our website, you agree to our data practices.
      </p>

      <hr />

      {/* ⭐ 2. Shipping Policy */}
      <h3>⭐ 2. Shipping Policy</h3>
      <p>We ship orders across India within 5 to 7 business days of purchase.</p>
      <p>
        Delivery usually takes 5 to 9 working days, depending on your location.
      </p>
      <p>Once shipped, you will receive a tracking ID via SMS.</p>
      <p>
        Shipping delays due to weather, courier issues, or holidays are beyond our control.
      </p>

      <hr />

      {/* ⭐ 3. Return & Refund Policy */}
      <h3>⭐ 3. Return & Refund Policy (रिटर्न और रिफंड पॉलिसी)</h3>
      <p>
        Because our products are handmade, natural & personal-care items, we do
        not accept returns once the product is opened or used.
      </p>

      <p>Returns/refunds are only eligible if:</p>
      <ul>
        <li>You receive a damaged, broken, or wrong product.</li>
      </ul>

      <p>
        → In such cases, please share an <strong>unboxing video within 24 hours</strong> of
        delivery on <strong>8975937796</strong> with order details and payment details.
      </p>

      <p>Refund will be processed only after verification by our support team.</p>

      <hr />

      {/* ⭐ 4. Terms & Conditions */}
      <h3>⭐ 4. Terms & Conditions</h3>
      <p>All Natural Nikhaar products are for external use only.</p>
      <p>Patch test is recommended before use.</p>
      <p>Results may vary depending on skin type and lifestyle.</p>
      <p>
        By using our website, you agree to follow our policies and respect our guidelines.
      </p>

      <p className="footer-note">
        © {new Date().getFullYear()} Natural NikhaaR — All Rights Reserved
      </p>
    </div>
  );
}

export default PrivacyPolicy;

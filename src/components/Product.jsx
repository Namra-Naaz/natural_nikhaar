import React, { useState } from "react";

const Product = () => {
  const images = [
    "/images/img1.jpeg",
    "/images/img2.jpeg",
    "/images/img3.jpeg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "30px" }}>
      <div style={{
        width: "450px",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        background: "#fff",
        textAlign: "center"
      }}>

        {/* IMAGE SLIDER */}
        <div style={{ position: "relative" }}>
          <button
            onClick={prevImage}
            style={{
              position: "absolute",
              top: "50%",
              left: "10px",
              transform: "translateY(-50%)",
              fontSize: "22px",
              padding: "6px 10px",
              borderRadius: "50%",
              background: "#eee",
              border: "none",
              cursor: "pointer"
            }}
          >
            ❮
          </button>

          <img
            src={images[currentIndex]}
            alt="product"
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              borderRadius: "10px"
            }}
          />

          <button
            onClick={nextImage}
            style={{
              position: "absolute",
              top: "50%",
              right: "10px",
              transform: "translateY(-50%)",
              fontSize: "22px",
              padding: "6px 10px",
              borderRadius: "50%",
              background: "#eee",
              border: "none",
              cursor: "pointer"
            }}
          >
            ❯
          </button>
        </div>

        {/* TITLE */}
        <h2 style={{ marginTop: "15px", fontWeight: "600" }}>
          Beauty Product
        </h2>

        {/* RATINGS */}
        <p style={{ margin: "5px 0", fontSize: "16px" }}>
          ⭐⭐⭐⭐⭐ <span style={{ color: "gray" }}>(123 ratings)</span>
        </p>

        {/* DESCRIPTION */}
        <p style={{ color: "#555", fontSize: "14px", marginTop: "10px" }}>
          A premium beauty product designed to improve your skincare routine. Long-lasting & dermatologist tested.
        </p>

        {/* BUY BUTTON */}
        <button
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            fontSize: "18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Buy Now
        </button>

        {/* COMMENTS */}
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <h4>Reviews</h4>

          <div style={{ background: "#f6f6f6", padding: "10px", borderRadius: "8px", marginTop: "10px" }}>
            <strong>Ayesha:</strong>
            <p>Very good product! Highly recommended.</p>
          </div>

          <div style={{ background: "#f6f6f6", padding: "10px", borderRadius: "8px", marginTop: "10px" }}>
            <strong>Rahul:</strong>
            <p>Worth the money, excellent quality!</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;

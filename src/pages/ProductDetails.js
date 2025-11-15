
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { products } from "../data";
// import "./ProductDetails.css";   // ✅ CORRECT CSS IMPORT

// const ProductDetails = () => {
//   const { id } = useParams();
//   const product = products.find((p) => p.id === parseInt(id));

//   const [index, setIndex] = useState(0);

//   const next = () => setIndex((prev) => (prev + 1) % product.images.length);
//   const prev = () =>
//     setIndex((prev) => (prev - 1 + product.images.length) % product.images.length);

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>

//         {/* IMAGE SLIDER */}
//         <div style={{ position: "relative" }}>
//           <button onClick={prev} style={styles.arrow}>❮</button>

//           <img
//             src={product.images[index]}
//             alt={product.name}
//             style={styles.bigImage}
//           />

//           <button onClick={next} style={{ ...styles.arrow, right: 0 }}>❯</button>
//         </div>

//         <h2 style={styles.title}>{product.name}</h2>

//         {/* Rating */}
//         <p style={styles.rating}>
//           ⭐⭐⭐⭐⭐ <span>({product.ratingCount} reviews)</span>
//         </p>

//         <p style={styles.desc}>{product.description}</p>

//         <p style={styles.price}>₹{product.price}</p>

//         <button style={styles.buyBtn}>Buy Now</button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   page: {
//     display: "flex",
//     justifyContent: "center",
//     padding: "30px",
//   },
//   card: {
//     width: "450px",
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "14px",
//     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//     textAlign: "center",
//   },
//   bigImage: {
//     width: "100%",
//     height: "300px",
//     borderRadius: "10px",
//     objectFit: "cover",
//   },
//   arrow: {
//     position: "absolute",
//     top: "50%",
//     left: 0,
//     transform: "translateY(-50%)",
//     padding: "8px 12px",
//     fontSize: "22px",
//     borderRadius: "50%",
//     background: "#eee",
//     cursor: "pointer",
//     border: "none",
//   },
//   title: {
//     marginTop: "15px",
//     fontWeight: "600",
//   },
//   rating: {
//     marginTop: "8px",
//     fontSize: "16px",
//   },
//   desc: {
//     fontSize: "15px",
//     color: "#555",
//     marginTop: "10px",
//   },
//   price: {
//     marginTop: "10px",
//     color: "#e60073",
//     fontSize: "26px",
//     fontWeight: "bold",
//   },
//   buyBtn: {
//     marginTop: "20px",
//     padding: "12px",
//     width: "100%",
//     background: "#ff4081",
//     color: "white",
//     border: "none",
//     fontSize: "18px",
//     borderRadius: "10px",
//     cursor: "pointer",
//   },
// };

// export default ProductDetails;

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  const [index, setIndex] = useState(0);

  // Reset image index when product changes
  useEffect(() => {
    setIndex(0);
  }, [id]);

  const next = () => setIndex((prev) => (prev + 1) % product.images.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + product.images.length) % product.images.length);

  if (!product) return <p>Product not found!</p>;

  return (
    <div className="details-wrapper">
      <div className="details-card">

        {/* IMAGE SLIDER */}
        <div className="image-slider">
          <button onClick={prev} className="arrow-btn">❮</button>
          <img src={product.images[index]} alt={product.name} className="main-image"/>
          <button onClick={next} className="arrow-btn">❯</button>
        </div>

        {/* THUMBNAILS */}
        <div className="thumbnail-row">
          {product.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="thumb"
              className={`thumbnail ${i === index ? "active-thumb" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        {/* PRODUCT INFO */}
        <h2 className="product-title">{product.name}</h2>
        <p className="details-desc">{product.description}</p>
        <h3 className="details-price">{product.price}</h3>

        {/* BUY BUTTON */}
        <a
          href="https://forms.gle/your-google-form-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="buy-button">Buy Now 💖</button>
        </a>
      </div>
    </div>
  );
};

export default ProductDetails;



// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// const ImageViewer = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Destructure the state passed from ProductCard
//   const {
//     images = [],
//     name = "No Name",
//     description = "No Description",
//     price = "No Price",
//     formLink = "#",
//     index: startIndex = 0,
//   } = location.state || {};

//   const [index, setIndex] = useState(startIndex);

//   if (!images || images.length === 0) return <p>No images found!</p>;

//   const nextImage = () => setIndex((i) => (i + 1) % images.length);
//   const prevImage = () =>
//     setIndex((i) => (i === 0 ? images.length - 1 : i - 1));

//   return (
//     <div
//       style={{
//         width: "100vw",
//         minHeight: "100vh",
//         background: "#f5f5f5",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         position: "relative",
//         padding: 20,
//         overflowY: "auto",
//       }}
//     >
//       {/* Close button */}
//       <button
//         onClick={() => navigate(-1)}
//         style={{
//           position: "absolute",
//           top: 20,
//           right: 20,
//           fontSize: 30,
//           background: "transparent",
//           color: "#d84860",
//           border: "none",
//           cursor: "pointer",
//           zIndex: 1000,
//         }}
//       >
//         &times;
//       </button>

//       {/* Previous button */}
//       <button
//         onClick={prevImage}
//         style={{
//           position: "absolute",
//           left: 20,
//           top: "50%",
//           transform: "translateY(-50%)",
//           fontSize: 40,
//           background: "transparent",
//           color: "#e436b0",
//           border: "none",
//           cursor: "pointer",
//           zIndex: 1000,
//         }}
//       >
//         &#8592;
//       </button>

//       {/* Next button */}
//       <button
//         onClick={nextImage}
//         style={{
//           position: "absolute",
//           right: 20,
//           top: "50%",
//           transform: "translateY(-50%)",
//           fontSize: 40,
//           background: "transparent",
//           color: "#e436b0",
//           border: "none",
//           cursor: "pointer",
//           zIndex: 1000,
//         }}
//       >
//         &#8594;
//       </button>

//       {/* Image + product details */}
//       <div
//         style={{
//           background: "#fff",
//           padding: "20px",
//           borderRadius: "15px",
//           textAlign: "center",
//           maxWidth: "90vw",
//           minWidth: "300px",
//           width: "fit-content",
//           boxShadow: "0 0 15px rgba(0,0,0,0.2)",
//           position: "relative",
//           zIndex: 1,
//         }}
//       >
//         <img
//           src={images[index]}
//           alt={name}
//           style={{
//             maxHeight: "60vh",
//             maxWidth: "100%",
//             objectFit: "contain",
//             borderRadius: "10px",
//             marginBottom: "20px",
//           }}
//         />

//         <h2>{name}</h2>
//         <p style={{ fontWeight: "bold", margin: "10px 0" }}>{price}</p>
//         <p style={{ margin: "10px 0" }}>{description}</p>

//         <a
//           href={formLink}
//           target="_blank"
//           rel="noopener noreferrer"
//           style={{
//             display: "inline-block",
//             marginTop: "15px",
//             padding: "10px 20px",
//             background: "#e03b9bff",
//             color: "#fff",
//             borderRadius: "5px",
//             textDecoration: "none",
//             fontWeight: "bold",
//           }}
//         >
//           Buy Now
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ImageViewer;

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const ImageViewer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Destructure the state passed from ProductCard
  const {
    images = [],
    name = "No Name",
    description = "No Description",
    price = "No Price",
    formLink = "#",
    index: startIndex = 0,
  } = location.state || {};

  const [index, setIndex] = useState(startIndex);

  // 👉 Swipe states MUST be before the early return
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  if (!images || images.length === 0) return <p>No images found!</p>;

  const nextImage = () => setIndex((i) => (i + 1) % images.length);
  const prevImage = () =>
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    const difference = touchStartX - touchEndX;

    if (difference > 50) {
      nextImage(); // swipe left → next
    } else if (difference < -50) {
      prevImage(); // swipe right → previous
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: 20,
        overflowY: "auto",
      }}
    >
      {/* Close button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          fontSize: 30,
          background: "transparent",
          color: "#d84860",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        &times;
      </button>

      {/* Previous button */}
      {/* <button
        onClick={prevImage}
        style={{
          position: "absolute",
          left: 20,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 40,
          background: "transparent",
          color: "#e436b0",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        &#8592;
      </button> */}

      {/* Next button */}
      {/* <button
        onClick={nextImage}
        style={{
          position: "absolute",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 40,
          background: "transparent",
          color: "#e436b0",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        &#8594;
      </button> */}

      {/* Image + product details */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "15px",
          textAlign: "center",
          maxWidth: "90vw",
          minWidth: "300px",
          width: "fit-content",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={images[index]}
            alt={name}
            style={{
              maxHeight: "60vh",
              maxWidth: "100%",
              objectFit: "contain",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          />
        </div>

        <h2>{name}</h2>
        <p style={{ fontWeight: "bold", margin: "10px 0" }}>{price}</p>
        <p style={{ margin: "10px 0" }}>{description}</p>

        <a
          href={formLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "15px",
            padding: "10px 20px",
            background: "#e03b9bff",
            color: "#fff",
            borderRadius: "5px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Buy Now
        </a>
      </div>
    </div>
  );
};

export default ImageViewer;

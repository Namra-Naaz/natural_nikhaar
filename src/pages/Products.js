
import React, { useState } from "react";
import { products } from "../data";
import { FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Products() {
  const [selectedIndex, setSelectedIndex] = useState(null); // selected product index
  const [selectedImageIndex, setSelectedImageIndex] = useState(0); // selected image index for modal

  const openModal = (index) => {
    setSelectedIndex(index);
    setSelectedImageIndex(0); // start from first image
  };

  const closeModal = () => setSelectedIndex(null);

  // Navigate between products
  const nextProduct = () =>
    setSelectedIndex((i) => (i + 1) % products.length);
  const prevProduct = () =>
    setSelectedIndex((i) => (i === 0 ? products.length - 1 : i - 1));

  // Navigate images inside modal
  const nextImage = () => {
    if (selectedIndex !== null) {
      setSelectedImageIndex(
        (i) => (i + 1) % products[selectedIndex].images.length
      );
    }
  };
  const prevImage = () => {
    if (selectedIndex !== null) {
      setSelectedImageIndex(
        (i) =>
          i === 0
            ? products[selectedIndex].images.length - 1
            : i - 1
      );
    }
  };

  return (
    <div className="products">
      <h2>Our Beauty Collection 💕</h2>
      <div className="product-grid">
        {products.map((item, index) => (
          <div
            key={item.id}
            className="product-card"
            onClick={() => openModal(index)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={item.images?.[0] || "/images/default.jpeg"}
              alt={item.name}
            />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={closeModal}>
              <FaTimes />
            </button>

            {/* Image navigation */}
            <button className="prev-btn" onClick={prevImage}>
              <FaArrowLeft />
            </button>

            <img
              src={
                products[selectedIndex].images[selectedImageIndex]
              }
              alt={products[selectedIndex].name}
              className="modal-img"
            />

            <button className="next-btn" onClick={nextImage}>
              <FaArrowRight />
            </button>

            {/* Product info */}
            <div className="modal-info">
              <h3>{products[selectedIndex].name}</h3>
              <p>{products[selectedIndex].description}</p>
              <p className="price">{products[selectedIndex].price}</p>
              <a
                href="https://forms.gle/your-google-form-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="buy-btn">Buy Now 💖</button>
              </a>
            </div>

            {/* Product navigation */}
            <div className="product-nav">
              <button onClick={prevProduct}>Previous Product</button>
              <button onClick={nextProduct}>Next Product</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;


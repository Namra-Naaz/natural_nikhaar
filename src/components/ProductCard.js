import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <button onClick={() => window.open(product.formLink, "_blank")}>
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;

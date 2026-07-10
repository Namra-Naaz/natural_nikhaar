
import React, { useEffect } from "react";
import { products } from "../data";
import { useNavigate, useLocation } from "react-router-dom";


function Products() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get search query
  const query = new URLSearchParams(location.search).get("search") || "";

  // Filter products based on search
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const openImageViewer = (product) => {
    navigate("/image-viewer", {
      state: {
        images: product.images,
        name: product.name,
        description: product.description,
        price: product.price,
        formLink: product.formLink,
        index: 0,
      },
    });
  };

  // -------- SECTION GROUPING LOGIC --------
  const sections = [
    { title: "Face Cream", range: [1, 3] },
    { title: "Hair Care", range: [4, 9] },
    { title: "Bath & Soaps", range: [10, 20] },
    { title: "Perfumes", range: [21, 23] },
    { title: "Serums", range: [24, 27] },
    { title: "Face Wash", range: [28, 29] },
    { title: "Lip", range: [30, 33] },
    { title: "Body Care", range: [34, 36] },
  ];

  // Function to filter products by section ID range
  const getSectionProducts = (min, max) => {
    return filteredProducts.filter((item) => item.id >= min && item.id <= max);
  };

  // Scroll to anchor on location change (handles navigation with hash)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      // try immediate find
      const scrollToId = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };

      if (!scrollToId()) {
        // retry shortly in case DOM isn't ready
        const t = setTimeout(() => {
          scrollToId();
        }, 120);
        // cleanup
        return () => clearTimeout(t);
      }
    }
    // no dependency on location.hash only so it runs for all location changes
  }, [location]);

  return (
    <div className="products">
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Our Beauty Collection 💕
      </h2>

      {/* If no products found */}
      {filteredProducts.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "30px", fontSize: "18px" }}>
          No products found 🔍
        </p>
      )}

      {/* Render Sections */}
      {sections.map((section) => {
        const sectionProducts = getSectionProducts(
          section.range[0],
          section.range[1]
        );

        if (sectionProducts.length === 0) return null;

        // create a safe id (no spaces/symbols)
        const id = section.title.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

        return (
          <div key={section.title} style={{ marginTop: "40px" }}>
            {/* SECTION HEADING */}
            <h2
              id={id}
              style={{
                textAlign: "left",
                fontSize: "24px",
                marginBottom: "15px",
                background: "linear-gradient(90deg, #ff8fc2, #9b51e0)",
                color: "white",
                padding: "10px 20px",
                borderRadius: "8px",
                width: "fit-content",
              }}
            >
              {section.title}
            </h2>

            {/* PRODUCT GRID */}
            <div className="product-grid">
              {sectionProducts.map((item) => (
                <div
                  key={item.id}
                  className="product-card"
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={item.images?.[0] || "/images/default.jpeg"}
                    alt={item.name}
                    onClick={() => openImageViewer(item)}
                  />
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Products;


import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Collapse } from "bootstrap";
import "./Navbar.css";

function Navbar() {
  const [searchInput, setSearchInput] = useState("");
  const navigate = useNavigate();


  
  // Close menu when a link is clicked
  const closeMenu = () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) {
      const bsCollapse = new Collapse(menu, { toggle: false });
      bsCollapse.hide();
    }
  };

  // Optional: Close menu if window is resized to large screens
  useEffect(() => {
    const handleResize = () => {
      const menu = document.getElementById("navMenu");
      if (window.innerWidth >= 992 && menu.classList.contains("show")) {
        const bsCollapse = new Collapse(menu, { toggle: false });
        bsCollapse.hide();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim() === "") return;

    navigate(`/products?search=${searchInput}`);
    setSearchInput("");
    closeMenu(); // Close menu after search
  };

  return (
    <nav className="navbar navbar-expand-lg nav-custom px-3 shadow-sm fixed-top">
      {/* Brand */}
      <Link className="navbar-brand p-0 m-0" to="/">
  <img
    src="/images/nikhaar_logo-removebg-preview.png"
    alt="Nikhaar Logo"
    className="navbar-logo"
  />
</Link>

      
      
      {/* Hamburger */}
      <button
        className="navbar-toggler custom-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
        aria-controls="navMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu */}
      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link nav-item-custom" to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-item-custom" to="/products" onClick={closeMenu}>
              Products
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-item-custom" to="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Search Bar */}
        <form className="d-flex search-box" onSubmit={handleSearch}>
          <input
            className="search-input"
            type="search"
            placeholder="Search Products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button className="search-btn" type="submit">
            Search
          </button>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;

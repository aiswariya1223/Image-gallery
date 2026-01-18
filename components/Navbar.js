import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <h1 className="logo">ARTDHOPE</h1>

      <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#gallery">ArtGallery</a></li>
        <li><a href="#artists">Artists</a></li>
        <li><a href="#collections">Collections</a></li>
      </ul>

      <div className="menu-icon" onClick={toggleMenu}>☰</div>
    </nav>
  );
}

export default Navbar;
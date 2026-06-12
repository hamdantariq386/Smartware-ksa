import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
   <div className="navbar-wrapper">
      <header className="navbar">
      <div className="logo">
  <img
    src={darkMode ? "/logo-white.webp" : "/logo-dark.webp"}
    alt="Smartware"
  />
</div>

      {/* 🌙 Toggle Button */}
      <div
        className={`toggle ${darkMode ? "active" : ""}`}
        onClick={() => setDarkMode(!darkMode)}
      >
        <div className="toggle-circle"></div>
      </div>

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/">About</a>
        <a href="/">News</a>

        <div className="dropdown">
          <span>Services ▾</span>
        </div>

        <div className="dropdown">
          <span>Read & Learn ▾</span>
        </div>
      </nav>

      <button className="contact-btn">
        Contact Us →
      </button>
      </header>
    </div>
  );
};

export default Navbar;
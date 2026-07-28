import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./../styles/topbar.css";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="logo" onClick={closeMenu}>
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
          <div className="logo-text">
            <span className="red">F</span><span className="blue">ilter</span>
            <span className="red"> T</span><span className="blue">ech</span>
            <span className="red"> T</span><span className="blue">rading</span>
          </div>
        </NavLink>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation */}
        <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/projects" onClick={closeMenu}>
            Projects
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu}>
            Shop
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact Us
          </NavLink>

          <NavLink to="/services" onClick={closeMenu}>
            Services
          </NavLink>

        </nav>
      </div>
    </header>
  );
}
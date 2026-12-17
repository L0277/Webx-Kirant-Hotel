"use client";

import { useEffect, useState } from "react";

const navLinks = ["Home", "About", "Rooms", "Dining", "Gallery", "Contact"];

interface NavbarProps {
  onBookNow: () => void;
}

export default function Navbar({ onBookNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__logo">
        <span className="navbar__logo-k">K</span>
        <span className="navbar__logo-text">IRANT</span>
      </div>

      <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="navbar__link" onClick={() => setMenuOpen(false)}>
            {link}
          </a>
        ))}
        <a href="#contact" className="navbar__btn" onClick={onBookNow}>Book Now</a>
      </nav>

      <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span className={`bar ${menuOpen ? "bar--open" : ""}`} />
        <span className={`bar ${menuOpen ? "bar--open" : ""}`} />
        <span className={`bar ${menuOpen ? "bar--open" : ""}`} />
      </button>
    </header>
  );
}

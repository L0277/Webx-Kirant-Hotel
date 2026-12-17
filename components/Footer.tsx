"use client";

import { useState } from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    // Simulate successful subscription
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-k">K</span>
            <span className="footer__logo-text">IRANT</span>
          </div>
          <p className="footer__tagline">
            Each moment is different and that makes them unique.
          </p>
          <div className="footer__socials">
            {["Instagram", "Facebook", "Twitter", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="footer__social" aria-label={s}>
                {s.charAt(0)}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__links-group">
          <h4 className="footer__heading">Navigate</h4>
          <ul className="footer__list">
            {["Home", "About Us", "Rooms & Villas", "Dining", "Gallery", "Contact"].map((l) => (
              <li key={l}><a href="#" className="footer__link">{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__links-group">
          <h4 className="footer__heading">Experiences</h4>
          <ul className="footer__list">
            {["Mountain Trekking", "Wellness & Spa", "Cultural Tours", "Fine Dining", "Photography Walks", "Yoga Retreats"].map((l) => (
              <li key={l}><a href="#" className="footer__link">{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__contact-group">
          <h4 className="footer__heading">Contact</h4>
          <ul className="footer__list footer__list--contact">
            <li>
              <span className="footer__icon">📍</span>
              <span>Himalayan Foothills, Ilam District,<br />Province No. 1, Nepal</span>
            </li>
            <li>
              <span className="footer__icon">📞</span>
              <span>+977-1-234-5678</span>
            </li>
            <li>
              <span className="footer__icon">✉️</span>
              <span>hello@kiranthotel.com</span>
            </li>
          </ul>

          <div className="footer__newsletter">
            <p>Stay in the loop</p>
            <form className="footer__newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                placeholder="Your email address"
                className={`footer__input ${status === "error" ? "footer__input--error" : ""}`}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              />
              <button type="submit" className="footer__subscribe">→</button>
            </form>
            {status === "success" && (
              <p className="footer__newsletter-msg footer__newsletter-msg--success">
                ✓ Thank you! You&apos;re now subscribed.
              </p>
            )}
            {status === "error" && (
              <p className="footer__newsletter-msg footer__newsletter-msg--error">
                ✗ Please enter a valid email address.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} Kirant Hotel &amp; Resort. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

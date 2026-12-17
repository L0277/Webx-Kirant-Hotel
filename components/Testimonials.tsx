"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "A Himalayan retreat like no other. Standing on the private rooftop terrace looking out at the panoramic peaks of the Annapurna range was pure magic. The attention to detail and authentic warmth of The Kirant sets a new standard for luxury in the hills.",
    name: "Aarpana Shrestha",
    date: "Sep 2025",
    stars: 5,
  },
  {
    quote:
      "Every single detail was considered — from the hand-woven textiles in our room to the locally sourced menu. The staff anticipated our needs before we even expressed them. Kirant is not just a hotel, it is an experience that lingers long after you leave.",
    name: "Rahul Mehta",
    date: "Oct 2025",
    stars: 5,
  },
  {
    quote:
      "We celebrated our anniversary here and it was nothing short of spectacular. The private villa with the plunge pool overlooking the mountains took our breath away. The sommelier curated a perfect pairing for our sunset dinner. Absolutely unforgettable.",
    name: "Priya & Arjun Kapoor",
    date: "Nov 2025",
    stars: 5,
  },
  {
    quote:
      "The Summit Table dinner was the highlight of our entire Himalayan trip. The chef's tasting menu wove stories of local Kirant heritage into every course. World-class gastronomy in one of the world's most breathtaking settings.",
    name: "David & Sarah Chen",
    date: "Dec 2025",
    stars: 5,
  },
  {
    quote:
      "From arrival to departure, perfection. The morning yoga session on the terrace with Himalayan peaks as your backdrop is something I will carry with me forever. Already planning our return.",
    name: "Mia Fernandez",
    date: "Jan 2026",
    stars: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  const t = testimonials[active];

  return (
    <section className="testimonials" id="gallery">
      <div className="testimonials__bg-text">KIRANT</div>

      <div className="testimonials__header">
        <p className="section-eyebrow">Guest Voices</p>
        <h2 className="section-title">
          What Our Guests <span className="accent">Are Saying</span>
        </h2>
      </div>

      <div className="testimonials__card">
        <div className="testimonials__stars">
          {"★".repeat(t.stars)}
        </div>
        <blockquote className="testimonials__quote">"{t.quote}"</blockquote>
        <div className="testimonials__author">
          <div className="testimonials__author-avatar">
            {t.name.charAt(0)}
          </div>
          <div>
            <p className="testimonials__author-name">{t.name}</p>
            <p className="testimonials__author-date">{t.date}</p>
          </div>
        </div>
      </div>

      <div className="testimonials__controls">
        <button className="testimonials__btn" onClick={prev} aria-label="Previous">‹</button>
        <span className="testimonials__counter">
          {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
        </span>
        <button className="testimonials__btn" onClick={next} aria-label="Next">›</button>
      </div>

      <div className="testimonials__dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`testimonials__dot ${i === active ? "testimonials__dot--active" : ""}`}
            onClick={() => setActive(i)}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

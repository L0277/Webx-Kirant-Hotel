"use client";

import { useState, useEffect } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomName?: string;
}

export default function BookingModal({ isOpen, onClose, roomName }: BookingModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "2",
    room: roomName || "Double Room",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync room name when prop changes
  useEffect(() => {
    if (roomName) setForm((f) => ({ ...f, room: roomName }));
  }, [roomName]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required.";
    if (!form.checkin) e.checkin = "Check-in date is required.";
    if (!form.checkout) e.checkout = "Check-out date is required.";
    if (form.checkin && form.checkout && form.checkout <= form.checkin)
      e.checkout = "Check-out must be after check-in.";
    return e;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setStatus("submitting");
    // Simulate API call — replace with real endpoint if needed
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  }

  function handleReset() {
    setForm({ name: "", email: "", phone: "", checkin: "", checkout: "", guests: "2", room: "Double Room", message: "" });
    setErrors({});
    setStatus("idle");
    onClose();
  }

  if (!isOpen) return null;

  // Today's date as min for date inputs
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Booking form">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>

        {status === "success" ? (
          <div className="modal__success">
            <div className="modal__success-icon">✓</div>
            <h3>Booking Request Received!</h3>
            <p>Thank you, <strong>{form.name}</strong>. We&apos;ve received your request and will confirm your reservation at <strong>{form.email}</strong> within 24 hours.</p>
            <button className="btn btn--primary" onClick={handleReset}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal__header">
              <p className="section-eyebrow">Reserve Your Stay</p>
              <h2 className="modal__title">Book Now</h2>
            </div>

            <form className="modal__form" onSubmit={handleSubmit} noValidate>
              <div className="modal__row">
                <div className="modal__field">
                  <label htmlFor="name">Full Name *</label>
                  <input id="name" name="name" type="text" placeholder="Liza Shrestha" value={form.name} onChange={handleChange} />
                  {errors.name && <span className="modal__error">{errors.name}</span>}
                </div>
                <div className="modal__field">
                  <label htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" placeholder="you@gmail.com" value={form.email} onChange={handleChange} />
                  {errors.email && <span className="modal__error">{errors.email}</span>}
                </div>
              </div>

              <div className="modal__row">
                <div className="modal__field">
                  <label htmlFor="phone">Phone Number</label>
                  <input id="phone" name="phone" type="tel" placeholder="+977-98XXXXXXXX" value={form.phone} onChange={handleChange} />
                </div>
                <div className="modal__field">
                  <label htmlFor="room">Room Type</label>
                  <select id="room" name="room" value={form.room} onChange={handleChange}>
                    <option>Double Room</option>
                    <option>Deluxe Suite</option>
                    <option>Private Villa</option>
                  </select>
                </div>
              </div>

              <div className="modal__row">
                <div className="modal__field">
                  <label htmlFor="checkin">Check-in Date *</label>
                  <input id="checkin" name="checkin" type="date" min={today} value={form.checkin} onChange={handleChange} />
                  {errors.checkin && <span className="modal__error">{errors.checkin}</span>}
                </div>
                <div className="modal__field">
                  <label htmlFor="checkout">Check-out Date *</label>
                  <input id="checkout" name="checkout" type="date" min={form.checkin || today} value={form.checkout} onChange={handleChange} />
                  {errors.checkout && <span className="modal__error">{errors.checkout}</span>}
                </div>
              </div>

              <div className="modal__row">
                <div className="modal__field">
                  <label htmlFor="guests">Number of Guests</label>
                  <select id="guests" name="guests" value={form.guests} onChange={handleChange}>
                    {["1","2","3","4"].map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>

              <div className="modal__field modal__field--full">
                <label htmlFor="message">Special Requests</label>
                <textarea id="message" name="message" rows={3} placeholder="Dietary requirements, celebrations, accessibility needs..." value={form.message} onChange={handleChange} />
              </div>

              <button type="submit" className="btn btn--primary modal__submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Confirm Booking Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

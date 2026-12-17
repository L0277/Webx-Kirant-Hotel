"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Dining from "@/components/Dining";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(undefined);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  function openBooking(room?: string) {
    setSelectedRoom(room);
    setModalOpen(true);
  }

  return (
    <>
      <Preloader />
      <div className={`page-wrapper ${loaded ? "page-wrapper--visible" : ""}`}>
        <Navbar onBookNow={() => openBooking()} />
        <main>
          <Hero onBookNow={() => openBooking()} />
          <About />
          <Rooms onBookNow={openBooking} />
          <Dining />
          <Testimonials />
        </main>
        <Footer />
      </div>
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        roomName={selectedRoom}
      />
    </>
  );
}

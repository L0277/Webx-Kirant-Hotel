"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setHide(true), 600);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  if (hide) return null;

  return (
    <div className={`preloader ${progress === 100 ? "fade-out" : ""}`}>
      <div className="preloader__inner">
        <div className="preloader__logo">
          <span className="preloader__logo-k">K</span>
          <span className="preloader__logo-text">IRANT</span>
        </div>
        <p className="preloader__tagline">Each moment is different and that makes them unique.</p>
        <div className="preloader__bar-wrap">
          <div className="preloader__bar" style={{ width: `${progress}%` }} />
        </div>
        <span className="preloader__count">{progress}%</span>
      </div>
    </div>
  );
}

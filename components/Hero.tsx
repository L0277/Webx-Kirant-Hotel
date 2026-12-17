export default function Hero({ onBookNow }: { onBookNow: () => void }) {
  return (
    <section className="hero" id="home">
      {/* Background overlay gradient */}
      <div className="hero__bg">
        <div className="hero__mountains">
          {/* SVG mountain silhouette */}
          <svg viewBox="0 0 1440 500" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a0a0f" />
                <stop offset="60%" stopColor="#1a1a2e" />
                <stop offset="100%" stopColor="#16213e" />
              </linearGradient>
              <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8e8f0" />
                <stop offset="100%" stopColor="#c0c0d0" />
              </linearGradient>
            </defs>
            {/* Sky */}
            <rect width="1440" height="500" fill="url(#skyGrad)" />
            {/* Stars */}
            {[...Array(60)].map((_, i) => (
              <circle
                key={i}
                cx={Math.sin(i * 137.5) * 700 + 720}
                cy={Math.cos(i * 137.5) * 200 + 150}
                r={i % 2 === 0 ? 1 : 1.5}
                fill="white"
                opacity={0.4 + (i % 5) * 0.1}
              />
            ))}
            {/* Far mountains */}
            <path d="M0 400 L120 220 L240 310 L380 160 L520 280 L640 120 L760 260 L900 100 L1020 240 L1160 150 L1300 270 L1440 200 L1440 500 L0 500 Z" fill="#1e1e35" />
            {/* Mid mountains */}
            <path d="M0 450 L100 300 L220 380 L340 240 L460 350 L580 200 L700 320 L820 180 L940 300 L1060 220 L1180 340 L1300 260 L1440 350 L1440 500 L0 500 Z" fill="#252540" />
            {/* Snow caps far */}
            <path d="M580 200 L620 240 L640 120 L660 240 L700 220 L680 270 L640 230 L600 265 Z" fill="url(#snowGrad)" opacity="0.9" />
            <path d="M860 100 L900 100 L940 160 L920 150 L900 170 L880 150 Z" fill="url(#snowGrad)" opacity="0.85" />
            {/* Foreground dark hills */}
            <path d="M0 480 L200 380 L400 420 L600 370 L800 400 L1000 360 L1200 410 L1440 380 L1440 500 L0 500 Z" fill="#0d0d1a" />
            {/* Pine trees silhouette */}
            {[80, 160, 250, 350, 1100, 1200, 1300, 1380].map((x, i) => (
              <g key={i} transform={`translate(${x}, 390)`}>
                <polygon points="0,-60 -18,0 18,0" fill="#0a0a14" />
                <polygon points="0,-45 -14,0 14,0" fill="#0a0a14" transform="translate(0,15)" />
                <rect x="-4" y="0" width="8" height="18" fill="#0a0a14" />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Welcome to</p>
        <h1 className="hero__title">
          <span>A Legendary</span>
          <span className="hero__title--accent">Welcome</span>
          <span>Every Time</span>
        </h1>
        <p className="hero__subtitle">
          Nestled in the heart of the mountains, Kirant Hotel is a modern retreat
          where adventure and luxury exist in perfect harmony.
        </p>
        <div className="hero__cta">
          <button onClick={onBookNow} className="btn btn--primary">Explore Rooms</button>
          <a href="#about" className="btn btn--outline">Our Story</a>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

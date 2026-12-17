export default function About() {
  const stats = [
    { number: "40", unit: "Keys", desc: "Luxurious Rooms & Private Villas" },
    { number: "10", unit: "Acres", desc: "Pristine Himalayan Foothills Sanctuary" },
    { number: "03", unit: "Venues", desc: "Bespoke Organic Fine Dining Realms" },
    { number: "360°", unit: "Views", desc: "Panoramic Himalayan Mountain Vistas" },
  ];

  return (
    <section className="about" id="about">
      <div className="about__container">
        <div className="about__text-side">
          <p className="section-eyebrow">Our Legacy</p>
          <h2 className="section-title">
            Where Creativity Meets<br />
            <span className="accent">Functionality</span>
          </h2>
          <p className="about__body">
            Welcome to Kirant Hotel, where creativity meets functionality to craft
            spaces that inspire. With a passion for design and a commitment to
            excellence, we transform ordinary spaces into extraordinary experiences.
          </p>
          <p className="about__body">
            From our architectural spaces that honor local craft to our meticulously
            designed culinary and wellness journeys, we invite you to immerse
            yourself in a legacy of warmth and unforgettable elegance.
          </p>
          <a href="#rooms" className="btn btn--primary">About Us</a>
        </div>

        <div className="about__visual-side">
          <div className="about__img-frame">
            <div className="about__img-placeholder">
              <svg viewBox="0 0 500 600" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="hotelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1a1a2e" />
                    <stop offset="100%" stopColor="#0d0d1a" />
                  </linearGradient>
                </defs>
                <rect width="500" height="600" fill="url(#hotelGrad)" />
                {/* Hotel building */}
                <rect x="80" y="200" width="340" height="300" fill="#1e1e35" rx="4" />
                <rect x="100" y="180" width="300" height="30" fill="#252540" rx="2" />
                {/* Windows grid — fixed pattern to avoid hydration mismatch */}
                {[0,1,2,3,4].map(row =>
                  [0,1,2,3,4,5].map(col => {
                    const lit = ((row * 7 + col * 3) % 5) !== 0;
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={110 + col * 50}
                        y={220 + row * 55}
                        width={28}
                        height={35}
                        fill={lit ? "#c9a84c" : "#1a1a2e"}
                        opacity={0.8}
                        rx="2"
                      />
                    );
                  })
                )}
                {/* Entrance */}
                <rect x="210" y="440" width="80" height="60" fill="#c9a84c" opacity="0.6" rx="4" />
                <rect x="225" y="450" width="20" height="50" fill="#0d0d1a" rx="2" />
                <rect x="255" y="450" width="20" height="50" fill="#0d0d1a" rx="2" />
                {/* Mountains background */}
                <path d="M0 200 L80 100 L160 160 L250 60 L340 140 L420 80 L500 150 L500 200 Z" fill="#252540" opacity="0.5" />
                <path d="M200 60 L250 60 L300 100 L260 95 L250 110 L240 95 Z" fill="#e8e8f0" opacity="0.7" />
                {/* Ground */}
                <rect x="0" y="500" width="500" height="100" fill="#0a0a14" />
                {/* Logo text */}
                <text x="250" y="560" textAnchor="middle" fill="#c9a84c" fontSize="22" fontFamily="Georgia, serif" letterSpacing="8">KIRANT</text>
                <text x="250" y="580" textAnchor="middle" fill="#888" fontSize="10" fontFamily="Georgia, serif" letterSpacing="4">HOTEL & RESORT</text>
              </svg>
            </div>
            <div className="about__img-tag">Est. 2020 · Himalayan Foothills</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="stats">
        {stats.map((s, i) => (
          <div className="stats__item" key={i}>
            <div className="stats__number">
              {s.number}<span className="stats__unit">{s.unit}</span>
            </div>
            <p className="stats__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

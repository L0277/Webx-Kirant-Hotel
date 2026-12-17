const rooms = [
  {
    name: "Double Room",
    tag: "Most Popular",
    desc: "Spacious double room with floor-to-ceiling windows framing the Himalayan peaks. Features a king-size bed, bespoke wooden furnishings, and an ensuite marble bathroom.",
    size: "42 m²",
    view: "Mountain View",
    guests: "2 Guests",
    price: "From $280/night",
    color: "#1a1a2e",
    accent: "#c9a84c",
  },
  {
    name: "Deluxe Suite",
    tag: "Best Value",
    desc: "An elevated sanctuary with a private living area, panoramic windows, and a soaking tub overlooking the alpine landscape. Perfect for extended stays.",
    size: "68 m²",
    view: "Panoramic View",
    guests: "2–3 Guests",
    price: "From $480/night",
    color: "#16213e",
    accent: "#a87c3a",
  },
  {
    name: "Private Villa",
    tag: "Exclusive",
    desc: "A standalone mountain villa with a private plunge pool, outdoor deck, and 360° Himalayan views. The ultimate in seclusion and luxury.",
    size: "120 m²",
    view: "360° View",
    guests: "2–4 Guests",
    price: "From $880/night",
    color: "#0d1117",
    accent: "#c9a84c",
  },
];

export default function Rooms({ onBookNow }: { onBookNow: (room: string) => void }) {
  return (
    <section className="rooms" id="rooms">
      <div className="rooms__header">
        <p className="section-eyebrow">Accommodations</p>
        <h2 className="section-title">
          Rooms & <span className="accent">Villas</span>
        </h2>
        <p className="rooms__subtitle">
          40 keys crafted for the discerning traveller — each space a private world.
        </p>
      </div>

      <div className="rooms__grid">
        {rooms.map((room, i) => (
          <div className="room-card" key={i}>
            <div className="room-card__visual" style={{ background: room.color }}>
              <RoomSVG index={i} accent={room.accent} />
              <span className="room-card__tag">{room.tag}</span>
            </div>
            <div className="room-card__body">
              <h3 className="room-card__name">{room.name}</h3>
              <p className="room-card__desc">{room.desc}</p>
              <div className="room-card__meta">
                <span>⬛ {room.size}</span>
                <span>🏔 {room.view}</span>
                <span>👤 {room.guests}</span>
              </div>
              <div className="room-card__footer">
                <span className="room-card__price">{room.price}</span>
                <button onClick={() => onBookNow(room.name)} className="btn btn--small">Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoomSVG({ index, accent }: { index: number; accent: string }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#1a1a2e" />
        <path d="M0 180 L60 100 L130 150 L200 80 L270 130 L340 70 L400 110 L400 180 Z" fill="#252540" />
        <path d="M180 80 L200 80 L225 110 L210 108 L200 120 L190 108 Z" fill="#e8e8f0" opacity="0.7" />
        {/* Bed */}
        <rect x="80" y="160" width="240" height="80" fill="#2a2a45" rx="6" />
        <rect x="85" y="155" width="230" height="30" fill="#333355" rx="4" />
        <rect x="100" y="162" width="80" height="50" fill={accent} opacity="0.3" rx="4" />
        <rect x="220" y="162" width="80" height="50" fill={accent} opacity="0.3" rx="4" />
        <rect x="82" y="158" width="20" height="28" fill="#3a3a60" rx="3" />
        <rect x="298" y="158" width="20" height="28" fill="#3a3a60" rx="3" />
        {/* Window */}
        <rect x="140" y="110" width="120" height="45" fill="#0d0d20" rx="2" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />
        <line x1="200" y1="110" x2="200" y2="155" stroke={accent} strokeWidth="0.5" strokeOpacity="0.4" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#16213e" />
        <path d="M0 160 L80 90 L160 130 L240 60 L320 110 L400 80 L400 160 Z" fill="#1e2d50" />
        <path d="M220 60 L240 60 L265 95 L248 92 L240 105 L232 92 Z" fill="#e8e8f0" opacity="0.65" />
        {/* Sofa */}
        <rect x="40" y="160" width="160" height="60" fill="#1e2d50" rx="8" />
        <rect x="40" y="155" width="160" height="20" fill="#253660" rx="4" />
        <rect x="35" y="158" width="15" height="62" fill="#1a2545" rx="4" />
        <rect x="190" y="158" width="15" height="62" fill="#1a2545" rx="4" />
        {/* Table */}
        <rect x="230" y="175" width="120" height="10" fill="#2a3a60" rx="3" />
        <rect x="250" y="185" width="8" height="30" fill="#2a3a60" />
        <rect x="332" y="185" width="8" height="30" fill="#2a3a60" />
        {/* Lamp */}
        <circle cx="290" cy="145" r="20" fill={accent} opacity="0.15" />
        <circle cx="290" cy="155" r="6" fill={accent} opacity="0.6" />
        <rect x="288" y="161" width="4" height="20" fill="#888" />
        {/* Large window */}
        <rect x="300" y="80" width="80" height="90" fill="#0a1428" rx="2" stroke={accent} strokeWidth="1" strokeOpacity="0.3" />
        <line x1="340" y1="80" x2="340" y2="170" stroke={accent} strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="300" y1="125" x2="380" y2="125" stroke={accent} strokeWidth="0.5" strokeOpacity="0.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="260" fill="#0d1117" />
      <path d="M0 150 L70 80 L150 120 L230 50 L310 100 L400 70 L400 150 Z" fill="#161b22" />
      <path d="M210 50 L230 50 L258 85 L240 83 L230 96 L220 83 Z" fill="#e8e8f0" opacity="0.7" />
      {/* Pool */}
      <ellipse cx="200" cy="195" rx="140" ry="40" fill="#0a3a5a" opacity="0.8" />
      <ellipse cx="200" cy="195" rx="135" ry="36" fill="#0d4870" opacity="0.6" />
      <path d="M65 195 Q110 180 155 195 Q200 210 245 195 Q290 180 335 195" fill="none" stroke="#4aa8d8" strokeWidth="1.5" opacity="0.4" />
      {/* Deck chairs */}
      <rect x="60" y="175" width="55" height="18" fill="#2a2a1a" rx="4" />
      <rect x="58" y="172" width="10" height="8" fill="#333320" rx="2" />
      <rect x="285" y="175" width="55" height="18" fill="#2a2a1a" rx="4" />
      <rect x="332" y="172" width="10" height="8" fill="#333320" rx="2" />
      {/* Umbrella */}
      <line x1="200" y1="140" x2="200" y2="175" stroke="#888" strokeWidth="2" />
      <path d="M160 143 Q200 120 240 143" fill={accent} opacity="0.7" />
      {/* Stars */}
      {[50, 100, 150, 250, 300, 350].map((x, i) => (
        <circle key={i} cx={x} cy={30 + i * 8} r="1.2" fill="white" opacity="0.6" />
      ))}
    </svg>
  );
}

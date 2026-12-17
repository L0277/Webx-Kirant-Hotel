const venues = [
  {
    name: "The Summit Table",
    type: "Fine Dining",
    desc: "An intimate dining experience with panoramic Himalayan views. Our chef curates a seasonal tasting menu inspired by local Kirant heritage and alpine ingredients.",
    hours: "7 PM – 11 PM",
    seats: "24 Covers",
  },
  {
    name: "The Meadow",
    type: "Organic Garden Restaurant",
    desc: "Farm-to-table dining in an open-air garden setting. Ingredients are harvested fresh from our on-site organic garden each morning.",
    hours: "7 AM – 10 PM",
    seats: "60 Covers",
  },
  {
    name: "Fireside Lounge",
    type: "Bar & Lounge",
    desc: "A cozy retreat with crackling fireplaces, rare Himalayan teas, craft cocktails, and a curated whisky collection from across the mountains.",
    hours: "4 PM – 1 AM",
    seats: "40 Covers",
  },
];

export default function Dining() {
  return (
    <section className="dining" id="dining">
      <div className="dining__header">
        <p className="section-eyebrow">Culinary Journey</p>
        <h2 className="section-title">
          Exquisite <span className="accent">Dining</span>
        </h2>
        <p className="dining__subtitle">
          Three unique venues, each telling a story of the mountains through taste.
        </p>
      </div>

      <div className="dining__venues">
        {venues.map((v, i) => (
          <div className="venue-card" key={i}>
            <div className="venue-card__visual">
              <DiningSVG index={i} />
            </div>
            <div className="venue-card__body">
              <span className="venue-card__type">{v.type}</span>
              <h3 className="venue-card__name">{v.name}</h3>
              <p className="venue-card__desc">{v.desc}</p>
              <div className="venue-card__meta">
                <span>🕐 {v.hours}</span>
                <span>🍽 {v.seats}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DiningSVG({ index }: { index: number }) {
  const colors = ["#1a1a2e", "#0f2027", "#0d1117"];
  const accents = ["#c9a84c", "#a87c3a", "#c9a84c"];

  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" fill={colors[index]} />
      {/* Background mountain */}
      <path d="M0 160 L100 70 L200 130 L300 50 L400 110 L400 160 Z" fill={colors[index] === "#1a1a2e" ? "#252540" : "#162030"} />
      {/* Table */}
      <ellipse cx="200" cy="195" rx="120" ry="30" fill="#1e1e35" />
      {/* Table cloth */}
      <ellipse cx="200" cy="190" rx="115" ry="27" fill="#252545" />
      {/* Candle */}
      <rect x="193" y="145" width="14" height="40" fill="#f5f5dc" rx="3" />
      <ellipse cx="200" cy="143" r="8" fill={accents[index]} opacity="0.4" />
      <circle cx="200" cy="143" r="3" fill={accents[index]} />
      {/* Plates */}
      <ellipse cx="140" cy="193" rx="30" ry="10" fill="#1a1a2e" />
      <ellipse cx="140" cy="192" rx="25" ry="8" fill="#2a2a40" />
      <ellipse cx="260" cy="193" rx="30" ry="10" fill="#1a1a2e" />
      <ellipse cx="260" cy="192" rx="25" ry="8" fill="#2a2a40" />
      {/* Wine glasses */}
      <path d="M170 170 Q175 185 170 190" fill="none" stroke="#888" strokeWidth="1.5" />
      <ellipse cx="170" cy="168" rx="8" ry="12" fill="none" stroke="#888" strokeWidth="1.5" />
      <line x1="170" y1="190" x2="162" y2="192" stroke="#888" strokeWidth="1.5" />
      <line x1="170" y1="190" x2="178" y2="192" stroke="#888" strokeWidth="1.5" />
      <path d="M230 170 Q235 185 230 190" fill="none" stroke="#888" strokeWidth="1.5" />
      <ellipse cx="230" cy="168" rx="8" ry="12" fill="none" stroke="#888" strokeWidth="1.5" />
      <line x1="230" y1="190" x2="222" y2="192" stroke="#888" strokeWidth="1.5" />
      <line x1="230" y1="190" x2="238" y2="192" stroke="#888" strokeWidth="1.5" />
      {/* Ambient glow */}
      <ellipse cx="200" cy="143" rx="40" ry="40" fill={accents[index]} opacity="0.05" />
    </svg>
  );
}

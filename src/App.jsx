import { useState } from "react";

const WEAPONS = [
  {
    name: "Leviathan Axe",
    origin: "Forged by Brok and Sindri",
    description: "Imbued with the freezing magic of the ice, a weapon of precision and devastating power. Returns to the wielder's hand upon command.",
    icon: "🪓"
  },
  {
    name: "Blades of Chaos",
    origin: "Forged in the depths of the Underworld",
    description: "Searing chains bound to the flesh. A reminder of a dark past, but a necessary tool to burn away the enemies of the present.",
    icon: "⚔️"
  },
  {
    name: "Draupnir Spear",
    origin: "Forged from the blood of a God",
    description: "A weapon that multiplies infinitely. It strikes with the force of the wind and detonates on command.",
    icon: "🔱"
  }
];

function App() {
  const [activeRealm, setActiveRealm] = useState("Midgard");

  const realms = [
    { name: "Midgard", desc: "The realm of mortals, cold and unforgiving. A place for a quiet life, interrupted by prophecy." },
    { name: "Alfheim", desc: "The realm of the elves, caught in eternal conflict over the light. Beautiful, yet treacherous." },
    { name: "Helheim", desc: "The realm of the dead. Freezing, desolate, where the ghosts of the past torment the living." }
  ];

  return (
    <div className="kratos-container">
      {/* Background Overlay */}
      <div className="ash-overlay"></div>

      {/* HERO SECTION */}
      <header className="hero">
        <h2 className="title-sparta">Ghost of Sparta</h2>
        <h1 className="title-kratos">KRATOS</h1>
        <div className="divider"></div>
        <p className="quote">"Death can have me when it earns me."</p>
      </header>

      {/* ARSENAL SECTION */}
      <section className="arsenal">
        <h3 className="section-heading">The Arsenal</h3>
        <div className="weapons-grid">
          {WEAPONS.map((weapon) => (
            <div key={weapon.name} className="weapon-card">
              <div className="weapon-icon">{weapon.icon}</div>
              <h4 className="weapon-name">{weapon.name}</h4>
              <p className="weapon-origin">{weapon.origin}</p>
              <p className="weapon-desc">{weapon.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section className="journey">
        <h3 className="section-heading">The Path Walked</h3>
        <div className="realm-selector">
          {realms.map((realm) => (
            <button 
              key={realm.name}
              className={`realm-btn ${activeRealm === realm.name ? 'active' : ''}`}
              onClick={() => setActiveRealm(realm.name)}
            >
              {realm.name}
            </button>
          ))}
        </div>
        <div className="realm-content">
          <p>{realms.find(r => r.name === activeRealm)?.desc}</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2 className="final-quote">"Do not be sorry. Be better."</h2>
        <div className="omega-symbol">Ω</div>
      </footer>
    </div>
  );
}

export default App;

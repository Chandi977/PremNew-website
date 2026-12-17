"use client";

export default function InjectionAdvantages() {
  return (
    <section className="advantages-section">
      <div className="advantages-band">
        <div className="advantages-shell">
          <p className="advantages-kicker">This isn&apos;t just a machine</p>
          <h2>It&apos;s Speed, Precision, and Creativity Coming Together to Shape the Products of Tomorrow</h2>

          <div className="advantages-highlight">
            <strong>Up to 25% cycle time reduction</strong>
            <p>
              Conformal cooling in injection moulding optimizes heat dissipation,
              allowing faster and more uniform cooling of the mould. This
              accelerates material solidification, reduces overall cycle time,
              and increases production efficiency&mdash;all while maintaining
              exceptional part quality.
            </p>
          </div>

          <p className="advantages-table-label">What this means for you</p>
          <div className="advantages-table">
            <p>Faster turnaround times without compromising the quality, precision, or reliability of every moulded component</p>
            <p>Higher production volumes that help you confidently meet growing market demand and delivery commitments</p>
            <p>Reduced energy consumption and lower overall operational costs through more efficient cooling and process control</p>
            <p>Enhanced part consistency across every production run for better fit, finish, and long-term performance stability</p>
          </div>
        </div>
      </div>

      <div className="value-band">
        <h2>Five-Point Value Proposition</h2>
        <div className="value-grid" aria-label="Five-point value proposition">
          <div><span>01</span></div>
          <div><span>02</span></div>
          <div><span>03</span></div>
          <div><span>04</span></div>
          <div><span>05</span></div>
        </div>
      </div>

      <style jsx>{`
        .advantages-section { width: 100%; background: #fff; }
        .advantages-band { background: #14264f; color: #fff; padding: 42px 0 48px; }
        .advantages-shell { width: min(1840px, 96%); margin: 0 auto; }
        .advantages-kicker { margin: 0 0 12px; color: rgba(255,255,255,.7); font-size: 12px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }
        .advantages-shell h2 { margin: 0 0 20px; color: #fff; font-family: var(--font-display); font-size: clamp(1.65rem,2.5vw,2.35rem); font-weight: 500; line-height: 1.2; }
        .advantages-highlight { background: rgba(255,255,255,.08); border-radius: 12px; padding: 14px 18px 16px; }
        .advantages-highlight strong { display: inline-flex; padding: 7px 13px; background: #ed2431; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; }
        .advantages-highlight p { margin: 12px 0 0; color: rgba(255,255,255,.86); font-size: 14px; line-height: 1.55; }
        .advantages-table-label { margin: 18px 0 8px; color: rgba(255,255,255,.72); font-size: 12px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }
        .advantages-table { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); border: 1px solid rgba(255,255,255,.25); }
        .advantages-table p { margin: 0; padding: 11px 14px; color: rgba(255,255,255,.9); font-size: 13px; line-height: 1.45; border-bottom: 1px solid rgba(255,255,255,.25); }
        .advantages-table p:nth-child(odd) { border-right: 1px solid rgba(255,255,255,.25); }
        .advantages-table p:nth-last-child(-n+2) { border-bottom: 0; }
        .value-band { padding: 44px 0 58px; background: #fff; }
        .value-band h2 { margin: 0 0 28px; text-align: center; color: #0b3378; font-family: var(--font-display); font-size: clamp(1.5rem,2.4vw,2rem); font-weight: 600; letter-spacing: .16em; text-transform: uppercase; }
        .value-grid { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 18px; width: 100%; }
        .value-grid div { min-height: 50px; display: grid; place-items: center; background: linear-gradient(180deg,#5f9cd4 0%,#2867b7 100%); box-shadow: 0 12px 20px rgba(20,55,110,.25); color: #fff; }
        .value-grid span { font-size: 15px; font-weight: 700; }
        @media (max-width: 800px) { .advantages-table { grid-template-columns: 1fr; } .advantages-table p, .advantages-table p:nth-child(odd), .advantages-table p:nth-last-child(-n+2) { border-right: 0; border-bottom: 1px solid rgba(255,255,255,.25); } .advantages-table p:last-child { border-bottom: 0; } .value-grid { gap: 8px; } }
        @media (max-width: 520px) { .advantages-shell { width: min(92%, 430px); } .value-band h2 { letter-spacing: .08em; } .value-grid { grid-template-columns: 1fr; padding: 0 16px; } }
      `}</style>
    </section>
  );
}

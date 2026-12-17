"use client";

import Image from "next/image";
import { useState } from "react";

export default function ServicesSection() {
  const [activeService, setActiveService] = useState("design");

  return (
    <section id="services" className="services-section">
      <div className="services-shell">
        <header className="services-heading">
          <p>Our services</p>
          <h2>We&apos;re providing quality moulding services</h2>
        </header>

        <div className="services-tabs" role="tablist" aria-label="Injection moulding services">
          <button type="button" role="tab" aria-selected={activeService === "design"} aria-controls="service-panel" className={activeService === "design" ? "is-active" : ""} onClick={() => setActiveService("design")}>
            Mould Design
          </button>
          <button type="button" role="tab" aria-selected={activeService === "moulding"} aria-controls="service-panel" className={activeService === "moulding" ? "is-active" : ""} onClick={() => setActiveService("moulding")}>
            Injection Moulding
          </button>
          <button type="button" role="tab" aria-selected={activeService === "secondary"} aria-controls="service-panel" className={activeService === "secondary" ? "is-active" : ""} onClick={() => setActiveService("secondary")}>
            Secondary Operations
          </button>
          <button type="button" role="tab" aria-selected={activeService === "quality"} aria-controls="service-panel" className={activeService === "quality" ? "is-active" : ""} onClick={() => setActiveService("quality")}>
            Quality Assurance
          </button>
        </div>

        <div id="service-panel" className="services-content" role="tabpanel">
          <div className="services-copy">
            {activeService === "design" && (
              <>
                <h3>Advanced injection mould design &amp; engineering</h3>
                <p>Our mould design process focuses on precision, durability, and repeatability. We validate every tool through detailed analysis before production.</p>
                <ul>
                  <li>DFM &amp; DFA analysis</li>
                  <li>Mould flow &amp; cooling simulation</li>
                  <li>Multi-cavity &amp; family moulds</li>
                  <li>Long-life tool design planning</li>
                </ul>
              </>
            )}
            {activeService === "moulding" && (
              <>
                <h3>Repeatable injection moulding production</h3>
                <p>Press capacity from 160 to 3000 tons supports precision parts, consumer durable housings, logistics products, and large-format industrial components.</p>
                <ul>
                  <li>Controlled process parameters</li>
                  <li>Medium and high-volume programs</li>
                  <li>Multi-cavity production planning</li>
                  <li>Repeat batch documentation</li>
                </ul>
              </>
            )}
            {activeService === "secondary" && (
              <>
                <h3>Secondary operations for finished assemblies</h3>
                <p>Post-moulding support brings component preparation, assembly, and finishing into one coordinated production workflow.</p>
                <ul>
                  <li>Trimming and finishing</li>
                  <li>Insert and sub-assembly work</li>
                  <li>Part marking and packing</li>
                  <li>Dispatch-ready inspection</li>
                </ul>
              </>
            )}
            {activeService === "quality" && (
              <>
                <h3>Documented quality assurance for every batch</h3>
                <p>Inspection controls verify dimensional accuracy, material integrity, surface finish, and functional performance before components leave the facility.</p>
                <ul>
                  <li>Dimensional inspection</li>
                  <li>Material verification</li>
                  <li>Surface and colour checks</li>
                  <li>Functional testing records</li>
                </ul>
              </>
            )}
          </div>

          <div className="services-image">
            <Image src="/injectionmolding/2 (1).webp" alt="Injection mould and tooling at Prem Industries India Limited" fill sizes="(max-width: 900px) 92vw, 42vw" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .services-section { background: #14264f; color: #fff; padding: 58px 0 70px; }
        .services-shell { width: min(1200px, 92%); margin: 0 auto; }
        .services-heading { text-align: center; margin-bottom: 14px; }
        .services-heading p { margin: 0 0 6px; color: rgba(255,255,255,.72); font-size: 13px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
        .services-heading h2 { margin: 0; color: #fff; font-size: 16px; font-weight: 500; }
        .services-tabs { display: flex; flex-wrap: wrap; justify-content: center; margin-bottom: 26px; }
        .services-tabs button { min-height: 44px; padding: 9px 20px; border: 1px solid rgba(255,255,255,.25); border-radius: 999px; background: transparent; color: rgba(255,255,255,.82); font-size: 13px; font-weight: 600; cursor: pointer; }
        .services-tabs button + button { margin-left: -1px; }
        .services-tabs button:hover, .services-tabs button:focus-visible { color: #fff; border-color: rgba(255,255,255,.7); }
        .services-tabs button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
        .services-tabs button.is-active { background: #e6222b; border-color: #e6222b; color: #fff; }
        .services-content { display: grid; grid-template-columns: minmax(0,1.05fr) minmax(320px,.95fr); align-items: center; gap: 56px; }
        .services-copy h3 { max-width: 620px; margin: 0 0 14px; color: #fff; font-family: var(--font-condensed),var(--font-display); font-size: clamp(2rem,3.1vw,2.8rem); line-height: 1.08; }
        .services-copy p { max-width: 690px; margin: 0 0 24px; color: rgba(255,255,255,.82); font-size: 15px; line-height: 1.7; }
        .services-copy ul { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px 28px; margin: 0; padding: 0; list-style: none; }
        .services-copy li { position: relative; padding-left: 16px; color: rgba(255,255,255,.9); font-size: 14px; }
        .services-copy li::before { content: ""; position: absolute; left: 0; top: .65em; width: 6px; height: 6px; border-radius: 50%; background: #ed2431; }
        .services-image { position: relative; min-height: 370px; overflow: hidden; border-radius: 18px; box-shadow: 0 20px 36px rgba(5,16,40,.35); }
        .services-image :global(img) { object-fit: cover; }
        @media (max-width: 900px) { .services-content { grid-template-columns: 1fr; gap: 30px; } .services-image { min-height: 340px; } }
        @media (max-width: 640px) { .services-section { padding: 42px 0 48px; } .services-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .services-tabs button + button { margin-left: 0; } .services-copy ul { grid-template-columns: 1fr; } .services-image { min-height: 280px; border-radius: 12px; } }
      `}</style>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.35 },
};

const aboutHighlights = [
  "Plastic injection moulding capacity from 160 to 3000 tons",
  "Advanced infrastructure for medium and high-volume OEM programs",
  "Machine range from 160 to 3000 tons for part-size flexibility",
  "Documented quality checks and traceable production workflows",
  "Long-term manufacturing partnerships focused on delivery reliability",
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <motion.div {...fadeUp} className="about-panel">
        <div className="about-panel-inner">
          <div className="about-text">
            <div className="about-tag">
              <span className="about-dot" />
              <span>Injection Moulding Division</span>
            </div>
            <h2>About Our Injection Moulding Division</h2>
            <p className="about-copy">
              Prem Industries India Limited&rsquo;s injection moulding division
              delivers high-volume plastic components with controlled
              tolerances for appliance, consumer, and industrial applications.
              Backed by a ₹200 crore expansion planned for 2024-2027, our
              facility is built for repeatability, scale, and delivery
              confidence.
            </p>
            <p className="about-copy">
              Our machine range spans 160 to 3000 tons, supporting everything
              from intricate small components to large industrial parts. With
              process-focused production control and repeatable cycle
              performance, customers receive stable part quality, finish
              consistency, and reliable output across batches.
            </p>
            <p className="about-copy">
              By combining engineering support, scalable capacity, tooling
              readiness, and responsive production planning, we help partners
              accelerate launches, reduce supply uncertainty, and maintain
              product consistency in market.
            </p>
            <div className="about-points">
              {aboutHighlights.map((item) => (
                <div key={item} className="about-point">
                  <span className="about-dot" />
                  <p className="about-point-title">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="about-shapes" aria-hidden="true">
            <span className="about-shape one" />
            <span className="about-shape two" />
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .about-section {
          background: #ffffff;
          padding: 0 0 24px;
          margin-top: -32px;
        }

        .about-panel {
          width: min(1400px, 94%);
          margin: 0 auto;
          background: linear-gradient(
            135deg,
            #0d144a 0%,
            #151d5f 45%,
            #1f2a7a 100%
          );
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 20px 44px rgba(8, 16, 48, 0.35);
        }

        .about-panel-inner {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(180px, 0.6fr);
          gap: clamp(18px, 4vw, 40px);
          align-items: stretch;
          padding: clamp(24px, 4vw, 42px);
        }

        .about-text {
          color: #0b1b2b;
          display: grid;
          gap: 12px;
        }

        .about-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.32em;
          color: #6b7280;
        }

        .about-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e11d2e;
        }

        .about-text h2 {
          margin: 6px 0 4px;
          font-size: clamp(26px, 3.2vw, 38px);
          text-transform: none;
          color: #0b1b2b;
          font-family: var(--font-condensed);
        }

        .about-points {
          display: grid;
          gap: 16px;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          margin: 8px 0 0;
        }

        .about-point {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .about-point .about-dot {
          margin-top: 6px;
          flex-shrink: 0;
        }

        .about-point-title {
          margin: 0;
          color: #0b1b2b;
          font-weight: 600;
          font-size: 13px;
          line-height: 1.5;
        }

        .about-copy {
          margin: 0;
          color: #4a587a;
          font-size: 15px;
          line-height: 1.7;
        }

        .about-shapes {
          position: relative;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          min-height: 180px;
        }

        .about-shape {
          position: absolute;
          width: clamp(120px, 18vw, 200px);
          height: clamp(200px, 26vw, 320px);
          background: linear-gradient(160deg, #1f0c4a 0%, #2a0d3f 100%);
          transform: skewX(-12deg);
          box-shadow: 0 18px 30px rgba(5, 12, 40, 0.35);
          opacity: 0.9;
        }

        .about-shape.one {
          right: clamp(120px, 10vw, 180px);
          background: linear-gradient(160deg, #1a2a7a 0%, #111a5c 100%);
        }

        .about-shape.two {
          right: 0;
        }

        @media (max-width: 900px) {
          .about-panel-inner {
            grid-template-columns: 1fr;
          }

          .about-shapes {
            min-height: 0;
            justify-content: flex-start;
            display: none;
          }

          .about-points {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

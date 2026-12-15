"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.3 },
};

const serviceTabs = [
  {
    label: "Plastic Injection Moulding",
    title: "Plastic Injection Moulding (200 cr.)",
    description:
      "Plastic Injection Moulding (200 cr.) planned for 2024-2027 for high-volume plastic components with controlled tolerances for appliance, consumer, and industrial applications across India.",
    bullets: [
      "₹200 crore investment planned for 2024-2027",
      "High-volume plastic components",
      "Controlled tolerances for appliance and consumer applications",
      "Industrial assembly support",
    ],
    image:
      "https://images.pexels.com/photos/19233057/pexels-photo-19233057.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    label: "Company Background",
    title: "Established in 1977",
    description:
      "Prem Industries India Limited stands as a pioneering force in product packaging solutions. From its inception, the company has been dedicated to innovation, quality, and client satisfaction.",
    bullets: [
      "Pioneering force since 1977",
      "Innovation, quality, and client satisfaction",
      "Stellar reputation in the industry",
      "Tailor-made solutions for all order sizes",
    ],
    image:
      "https://images.pexels.com/photos/18569745/pexels-photo-18569745.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    label: "Manufacturing Footprint",
    title: "Multi-Unit Manufacturing",
    description:
      "Multiple manufacturing units across Uttar Pradesh and the NCR region supporting scalable production and disciplined quality assurance for sheet metal, plastics, and industrial component programs.",
    bullets: [
      "Unit 1: Ghaziabad - Bulandshahar Road",
      "Unit 2: Ghaziabad - G.T. Road",
      "Unit 3: Greater Noida - Ecotech XII",
      "Unit 4: Dadri - Gautam Buddha Nagar",
    ],
    image:
      "https://images.pexels.com/photos/4225118/pexels-photo-4225118.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    label: "Sustainability",
    title: "Green Initiative",
    description:
      "By 2030, we aim to become 100% carbon-free in electrical generation. Solar power plant of 0.5 mW already installed.",
    bullets: [
      "100% carbon-free target by 2030",
      "0.5 mW solar power plant installed",
      "Eco-conscious manufacturing practices",
      "Sustainable value creation",
    ],
    image:
      "https://images.pexels.com/photos/28146795/pexels-photo-28146795.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);
  const service = serviceTabs[activeService];

  return (
    <section id="services" className="services-section">
      <div className="services-shell">
        <motion.div {...fadeUp} className="services-heading">
          <p className="services-eyebrow">Injection Moulding Expansion</p>
          <h2>Plastic Injection Moulding (200 cr.) - 2024-2027</h2>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="services-tabs max-[768px]:!grid max-[768px]:grid-cols-2 max-[768px]:gap-3 max-[768px]:w-full"
        >
          {serviceTabs.map((tab, index) => (
            <button
              key={tab.label}
              onClick={() => setActiveService(index)}
              className={`services-tab${
                activeService === index ? " is-active" : ""
              } max-[768px]:!w-full max-[768px]:min-w-0 max-[768px]:whitespace-normal max-[768px]:leading-[1.2]`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="services-content">
        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
          <h3>{service.title}</h3>
          <p className="services-description">{service.description}</p>
          <div className="services-bullets">
            {service.bullets.map((bullet) => (
              <div key={bullet} className="services-bullet">
                <span className="services-dot" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
          <div className="services-image">
            <Image
              src={service.image}
              alt={service.label}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="services-image-media"
            />
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .services-section {
          background: #14264f;
          color: #ffffff;
          padding: 40px 0 56px;
        }

        .services-shell {
          width: min(1200px, 92%);
          margin: 0 auto 26px;
          text-align: center;
          padding: 20px 0 0;
        }

        .services-heading {
          text-align: center;
          margin-bottom: 16px;
        }

        .services-eyebrow {
          margin: 0 0 10px;
          font-size: clamp(13px, 1.3vw, 16px) !important;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(220, 235, 255, 0.78);
          font-family: var(--font-condensed);
          font-weight: 500;
          line-height: 1.2;
        }

        .services-heading h2 {
          margin: 0;
          font-size: clamp(28px, 3.4vw, 42px);
          font-weight: 700;
          text-transform: none;
          color: #ffffff;
          line-height: 1.12;
          font-family: var(--font-condensed);
        }

        .services-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          width: 100%;
          margin: 0 auto;
        }

        .services-tab {
          border-radius: 999px;
          padding: 11px 20px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: rgba(255, 255, 255, 0.75);
          font-size: 13px;
          font-weight: 600;
          font-family: var(--font-roboto);
          letter-spacing: 0.01em;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
          margin: 0;
        }

        .services-tab:hover {
          border-color: rgba(255, 255, 255, 0.6);
          color: #ffffff;
        }

        .services-tab.is-active {
          background: #e11d2e;
          border-color: #e11d2e;
          color: #ffffff;
        }

        .services-content {
          width: min(1200px, 92%);
          margin: 0 auto;
          display: grid;
          gap: 38px;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          align-items: center;
        }

        .services-content h3 {
          margin: 0 0 14px;
          font-size: clamp(28px, 2.9vw, 40px);
          font-weight: 700;
          color: #ffffff;
          line-height: 1.14;
          font-family: var(--font-condensed);
        }

        .services-description {
          margin: 0 0 24px;
          font-size: 16px;
          color: rgba(235, 245, 255, 0.82);
          line-height: 1.72;
          font-family: var(--font-roboto);
        }

        .services-bullets {
          display: grid;
          gap: 14px 18px;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .services-bullet {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          color: rgba(235, 245, 255, 0.9);
          font-family: var(--font-roboto);
        }

        .services-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e11d2e;
        }

        .services-image {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.04);
          overflow: hidden;
          box-shadow: 0 16px 32px rgba(6, 20, 50, 0.4);
        }

        .services-image-media {
          object-fit: cover;
          object-position: center;
        }

        @media (max-width: 900px) {
          .services-content {
            grid-template-columns: 1fr;
          }

          .services-bullets {
            grid-template-columns: 1fr;
          }

          .services-tabs {
            width: min(720px, 94%);
            gap: 10px;
          }
        }

        @media (max-width: 768px) {
          .services-section {
            padding: 24px 0 36px;
          }

          .services-tabs {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            column-gap: 12px;
            row-gap: 12px;
            width: 100%;
            margin: 12px auto 20px;
            align-items: stretch;
            justify-items: stretch;
          }

          .services-tab {
            display: flex;
            width: 100% !important;
            min-width: 0;
            align-items: center;
            justify-content: center;
            padding: 10px 10px;
            letter-spacing: 0.02em;
            margin: 0;
            text-align: center;
          }

          .services-shell {
            width: min(520px, 92%);
            margin-bottom: 8px;
          }

          .services-eyebrow {
            font-size: clamp(12px, 3.8vw, 14px) !important;
            letter-spacing: 0.14em;
          }

          .services-heading h2 {
            font-size: clamp(24px, 6vw, 32px);
          }

          .services-content {
            gap: 18px;
          }

          .services-description {
            font-size: 14px;
          }

          .services-image {
            border-radius: 14px;
            aspect-ratio: 4 / 3;
          }
        }
      `}</style>
    </section>
  );
}

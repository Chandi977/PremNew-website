"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InfrastructureData from "./infrastructureData";

const infraCards = [
  {
    title: "Coil Slitting Machine",
    text: "1 unit - coil slitting for sheet metal processing.",
    icon: "spark",
  },
  {
    title: "CTL Machines",
    text: "3 units (Cut to Length) for precise length cutting.",
    icon: "check",
  },
  {
    title: "Shearing Machine",
    text: "1 unit - shearing for sheet metal components.",
    icon: "shield",
  },
  {
    title: "Press Shop",
    text: "40 to 650 tons press shop covering white goods industries.",
    icon: "bolt",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function InfraIcon({ name }) {
  if (name === "spark") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3v3m0 12v3M4.2 5.2l2.1 2.1m9.4 9.4 2.1 2.1M3 12h3m12 0h3M5.2 18.8l2.1-2.1m9.4-9.4 2.1-2.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="12"
          r="3.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M8.5 12.2 11 14.7l4.5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M13 2 4 13h7l-1 9 9-12h-7l1-8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Infrastructure() {
  return (
    <motion.section
      className="press-infra"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <div className="press-infra-grid mx-auto w-full max-w-[1380px] px-[14px] sm:px-[18px] lg:px-6">
        <div className="press-infra-text">
          <h2>INFRASTRUCTURE FOR PRESS SHOP</h2>
          <p>
            Factory set up on 22,000 sq. mtr area with ~4.5 lakh sq. ft
            built-up area across 3 floors. Initial investment of 75 crores INR
            with 175 crores INR projected investment over 3 years. 100% power
            backup. Machinery includes coil slitting machine (1), CTL machines
            (3), and shearing machine (1).
          </p>
          <div className="press-infra-cards">
            {infraCards.map((card) => (
              <div className="press-infra-card" key={card.title}>
                <span className="press-infra-icon" aria-hidden="true">
                  <InfraIcon name={card.icon} />
                </span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="press-infra-links">
            {InfrastructureData.map((item) => (
              <Link key={item.id} href={item.category} className="press-infra-link">
                {item.location}
              </Link>
            ))}
          </div>
        </div>

        <div className="press-infra-media">
          <div className="press-infra-image">
            <Image
              src="/sheetmetal/5.jpg.jpeg"
              alt="Press shop infrastructure"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .press-infra {
          background: radial-gradient(
            circle at top,
            rgba(220, 234, 252, 0.8),
            rgba(247, 250, 255, 0.9) 55%,
            #ffffff 100%
          );
          padding: 72px 0;
          color: #0b1b2b;
        }

        .press-infra-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 36px;
          align-items: stretch;
        }

        .press-infra-text h2 {
          font-size: clamp(26px, 3.4vw, 40px);
          margin: 0 0 12px;
          color: #0b1b2b;
          font-family: var(--font-condensed);
        }

        .press-infra-text p {
          margin: 0 0 22px;
          color: #2b3c4c;
          line-height: 1.6;
          font-size: 14px;
        }

        .press-infra-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .press-infra-links {
          margin-top: 22px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, max-content));
          gap: 12px 14px;
          align-items: start;
        }

        .press-infra-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 999px;
          border: 1px solid rgba(11, 60, 160, 0.12);
          background: linear-gradient(180deg, #ffffff 0%, #f5f8ff 100%);
          padding: 10px 18px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #0b1b2b;
          text-decoration: none;
          text-transform: uppercase;
          box-shadow: 0 10px 20px rgba(13, 28, 45, 0.08);
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            color 0.2s ease;
        }

        .press-infra-link::after {
          content: "->";
          font-size: 11px;
          line-height: 1;
          color: #e92227;
        }

        .press-infra-link:hover,
        .press-infra-link:focus-visible {
          transform: translateY(-2px);
          border-color: rgba(233, 34, 39, 0.24);
          background: linear-gradient(180deg, #ffffff 0%, #fff1f2 100%);
          color: #091728;
          box-shadow: 0 14px 24px rgba(13, 28, 45, 0.12);
          outline: none;
        }

        .press-infra-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          gap: 12px;
          box-shadow: 0 16px 26px rgba(13, 28, 45, 0.12);
        }

        .press-infra-card h3 {
          margin: 0 0 6px;
          font-size: 15px;
          color: #0b1b2b;
          font-weight: 700;
        }

        .press-infra-card p {
          margin: 0;
          font-size: 12px;
          color: #2b3c4c;
          line-height: 1.5;
        }

        .press-infra-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: rgba(17, 76, 160, 0.08);
          color: #0b3ca0;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .press-infra-icon :global(svg) {
          width: 20px;
          height: 20px;
        }

        .press-infra-media {
          display: flex;
          justify-content: center;
          align-self: stretch;
        }

        .press-infra-image {
          position: relative;
          width: min(620px, 100%);
          height: 100%;
          min-height: 360px;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 22px 36px rgba(12, 20, 32, 0.18);
        }

        .press-infra-image :global(img) {
          object-fit: cover;
          object-position: center;
        }

        @media (max-width: 900px) {
          .press-infra {
            padding: 56px 0;
          }

          .press-infra-media {
            order: -1;
          }

          .press-infra-image {
            width: 100%;
            height: auto;
            min-height: 240px;
            aspect-ratio: 4 / 3;
          }
        }

        @media (max-width: 640px) {
          .press-infra-cards {
            grid-template-columns: 1fr;
          }

          .press-infra-links {
            grid-template-columns: 1fr;
          }

          .press-infra-card {
            padding: 14px;
          }
        }
      `}</style>
    </motion.section>
  );
}

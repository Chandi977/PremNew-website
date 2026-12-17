"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function InjectionHero() {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = navigator.connection?.saveData;

    if (!prefersReducedMotion && !saveData) {
      const frameId = window.requestAnimationFrame(() => {
        setShouldLoadVideo(true);
      });
      return () => window.cancelAnimationFrame(frameId);
    }
  }, []);

  return (
    <motion.section
      className="injection-hero-wrap"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
    >
      <div className="im-hero">
        <div className="im-hero-media">
          {shouldLoadVideo ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster="/injectionmolding/injection.webp"
              className="im-hero-video"
            >
              <source src="/injectionmolding/hero.webm" type="video/webm" />
            </video>
          ) : (
            <Image
              src="/injectionmolding/injection.webp"
              alt="Plastic injection moulding division at Prem Industries India Limited"
              fill
              priority
              sizes="100vw"
              className="im-hero-video"
            />
          )}
        </div>
        <div className="im-hero-overlay" />
        <div className="im-hero-diagonal" aria-hidden="true" />

        <div className="im-hero-content mx-auto w-full max-w-[1250px] px-4 sm:px-6 lg:px-10">
          <div className="im-hero-text">
            <span className="im-hero-eyebrow">
              INJECTION MOULDING SOLUTIONS IN INDIA
            </span>
            <h1>
              PRECISION INJECTION
              <br />
              MOULDING FOR OEM
              <br />
              AND INDUSTRIAL
              <br />
              PROGRAMS
            </h1>
            <p className="im-hero-lead">
              Prem Industries India Limited supports OEM plastic components,
              consumer durables, and industrial assemblies with injection
              moulding capacity from 160 to 3000 tons, backed by a production
              setup built for repeatability, scale, and delivery confidence.
            </p>
            <Link href="/contact" className="im-hero-cta">
              REQUEST AN INJECTION QUOTE
            </Link>
          </div>
        </div>

        <div className="im-hero-white-strip" aria-hidden="true" />

        <div className="im-hero-cutout" aria-hidden="true">
          <Image
            src="/injectionmolding/machine.webp"
            alt=""
            width={460}
            height={280}
            priority
            className="im-cutout-img"
          />
        </div>
      </div>

      {/* 50+ Years of Excellence Band */}
      <div className="im-legacy-band">
        <div className="mx-auto grid w-full max-w-[1250px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-10">
          <div className="im-years-box">
            <span className="im-corner tl" aria-hidden="true" />
            <span className="im-corner tr" aria-hidden="true" />
            <span className="im-corner bl" aria-hidden="true" />
            <span className="im-corner br" aria-hidden="true" />
            <span className="im-years-num">
              50<sup>+</sup>
            </span>
            <span className="im-years-label">YEARS</span>
          </div>
          <div className="im-legacy-copy">
            <h2>50+ YEARS OF EXCELLENCE</h2>
            <span className="im-legacy-sub">BUSINESS EXPERIENCE</span>
            <p>
              Prem Industries India Limited brings decades of manufacturing
              experience to injection moulding, combining established execution
              discipline with modern plastic processing capability. Our goal is
              to help customers source molded components from a partner that
              understands quality consistency, production planning, and
              long-term supply reliability.
            </p>
            <Link href="/about" className="im-legacy-btn">
              LEARN MORE ABOUT US
            </Link>
          </div>
        </div>
      </div>

      {/* Machine Intro Split */}
      <div className="im-intro-band">
        <div className="mx-auto grid w-full max-w-[1250px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#f6f8fc]">
            <Image
              src="/injectionmolding/machine.webp"
              alt="Industrial injection moulding machine at Prem Industries"
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-contain p-2"
            />
          </div>
          <div className="im-intro-copy">
            <span className="im-intro-kicker">
              High-Tonnage OEM Manufacturing
            </span>
            <h2>Injection Moulding</h2>
            <p>
              Our injection moulding division supports consumer durables,
              material handling pallets and crates, precision spools, and
              custom-engineered OEM parts with repeatable cycle times and
              dimensional accuracy.
            </p>
            <div className="im-intro-box">
              <strong>160T – 3000T Press Capacity</strong>
              <span>
                Supported by mould design review, tool room maintenance, and
                secondary assembly operations.
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .injection-hero-wrap {
          width: 100%;
          background: #ffffff;
        }

        .im-hero {
          position: relative;
          z-index: 2;
          min-height: calc(100vh - var(--pm-global-hero-offset, 64px));
          min-height: calc(100dvh - var(--pm-global-hero-offset, 64px));
          display: flex;
          align-items: center;
          overflow: visible;
          background: #0d2b5c;
        }

        .im-hero-media {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .im-hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .im-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            100deg,
            rgba(18, 28, 48, 0.78) 0%,
            rgba(22, 42, 78, 0.52) 52%,
            rgba(28, 62, 118, 0.28) 100%
          );
        }

        .im-hero-diagonal {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 52%;
          background: rgba(48, 96, 168, 0.36);
          clip-path: polygon(34% 0, 100% 0, 100% 100%, 0 100%);
          pointer-events: none;
        }

        .im-hero-content {
          position: relative;
          z-index: 2;
          padding-top: 64px;
          padding-bottom: 88px;
        }

        .im-hero-text {
          max-width: 560px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .im-hero-eyebrow {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.16);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #ffffff;
        }

        .im-hero-text h1 {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(2.15rem, 3.9vw, 3.35rem);
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          color: #ffffff;
        }

        .im-hero-lead {
          margin: 0;
          max-width: 480px;
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.9);
        }

        .im-hero-cta {
          margin-top: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          padding: 13px 26px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.42);
          background: rgba(15, 28, 56, 0.35);
          color: #ffffff;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }

        .im-hero-cta:hover {
          background: rgba(255, 255, 255, 0.14);
          border-color: rgba(255, 255, 255, 0.75);
        }

        .im-hero-white-strip {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 22px;
          background: #ffffff;
          z-index: 2;
          pointer-events: none;
        }

        .im-hero-cutout {
          position: absolute;
          right: max(24px, calc((100% - 1250px) / 2 + 24px));
          bottom: -44px;
          z-index: 3;
          pointer-events: none;
        }

        .im-cutout-img {
          width: clamp(260px, 32vw, 440px);
          height: auto;
          object-fit: contain;
        }

        .im-legacy-band {
          position: relative;
          z-index: 1;
          background: #081c4a;
          color: #ffffff;
          padding-top: 20px;
        }

        .im-years-box {
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 36px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .im-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(255, 255, 255, 0.55);
          border-style: solid;
          border-width: 0;
        }

        .im-corner.tl {
          top: 0;
          left: 0;
          border-top-width: 2px;
          border-left-width: 2px;
        }

        .im-corner.tr {
          top: 0;
          right: 0;
          border-top-width: 2px;
          border-right-width: 2px;
        }

        .im-corner.bl {
          bottom: 0;
          left: 0;
          border-bottom-width: 2px;
          border-left-width: 2px;
        }

        .im-corner.br {
          bottom: 0;
          right: 0;
          border-bottom-width: 2px;
          border-right-width: 2px;
        }

        .im-years-num {
          font-family: var(--font-display);
          font-size: 3.5rem;
          font-weight: 700;
          line-height: 1;
          color: rgba(255, 255, 255, 0.35);
        }

        .im-years-num sup {
          font-size: 0.45em;
          vertical-align: super;
          margin-left: 2px;
        }

        .im-years-label {
          font-size: 13px;
          letter-spacing: 0.28em;
          color: #ffffff;
          font-weight: 600;
        }

        .im-legacy-copy h2 {
          margin: 0 0 6px;
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 2.5vw, 2.1rem);
          text-transform: uppercase;
          color: #ffffff;
        }

        .im-legacy-sub {
          display: block;
          margin-bottom: 12px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
        }

        .im-legacy-copy p {
          margin: 0 0 16px;
          max-width: 720px;
          font-size: 14.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.84);
        }

        .im-legacy-btn {
          display: inline-flex;
          align-items: center;
          padding: 9px 20px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 999px;
          color: #ffffff;
          font-size: 12.5px;
          font-weight: 600;
          text-decoration: none;
        }

        .im-legacy-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .im-intro-band {
          background: #ffffff;
        }

        .im-intro-kicker {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #14254c;
          margin-bottom: 6px;
        }

        .im-intro-copy h2 {
          margin: 0 0 12px;
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 2.8vw, 2.4rem);
          text-transform: uppercase;
          color: #14254c;
        }

        .im-intro-copy p {
          margin: 0 0 18px;
          font-size: 15px;
          line-height: 1.7;
          color: #53545a;
        }

        .im-intro-box {
          background: #001041;
          color: #ffffff;
          padding: 16px 20px;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .im-intro-box strong {
          font-size: 14.5px;
          color: #ffffff;
        }

        .im-intro-box span {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.82);
        }

        @media (max-width: 900px) {
          .im-hero-cutout {
            display: none;
          }
        }
      `}</style>
    </motion.section>
  );
}

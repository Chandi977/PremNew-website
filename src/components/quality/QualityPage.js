"use client";

import Image from "next/image";
import Link from "next/link";

import { CapabilityHero } from "@/components/capabilities/CapabilityHero";
import { qualityPageData } from "@/app/_shared/pages/quality";

import { Rubik, Open_Sans } from "next/font/google";

import "./quality-page.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-q-sans",
  display: "swap",
});

const {
  heroCopy,
  processCopy,
  prioritiesCopy,
  controlsCopy,
  headings,
  processImage,
  priorities,
  controlBlocks,
  relatedLinks,
  relatedAriaLabel,
} = qualityPageData;

export default function QualityPage({
  title,
  heroImage,
  heroImageAlt,
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/infrastructure" },
    { label: "Quality & Compliance", href: "/quality" },
  ],
}) {
  return (
    <article
      className={`quality-page ${rubik.variable} ${openSans.variable}`}
    >
      <CapabilityHero
        title={title}
        description={heroCopy}
        backgroundImage={heroImage}
        backgroundImageAlt={heroImageAlt}
        breadcrumbs={breadcrumbs}
      />

      <section
        className="quality-section quality-process"
        aria-labelledby="quality-process-title"
      >
        <div className="quality-container quality-process-grid">
          <div className="quality-process-copy">
            <h2 id="quality-process-title">{headings.process}</h2>
            <span className="quality-heading-rule" aria-hidden="true" />
            <p>{processCopy}</p>
          </div>
          <div className="quality-process-media">
            <Image
              src={processImage.src}
              alt={processImage.alt}
              fill
              sizes="(max-width: 960px) 100vw, 58vw"
              className="quality-image"
              formats={["image/avif", "image/webp"]}
            />
          </div>
        </div>
      </section>

      <section
        className="quality-section quality-priorities"
        aria-labelledby="quality-priorities-title"
      >
        <div className="quality-container">
          <div className="quality-section-head">
            <h2 id="quality-priorities-title">{headings.priorities}</h2>
            <span className="quality-heading-rule" aria-hidden="true" />
            <p>{prioritiesCopy}</p>
          </div>
          <ul className="quality-priority-list">
            {priorities.map((item) => (
              <li key={item.label} className="quality-priority-item">
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="quality-section quality-control"
        aria-labelledby="quality-control-title"
      >
        <div className="quality-container">
          <div className="quality-section-head quality-control-head">
            <h2 id="quality-control-title">{headings.controls}</h2>
            <span className="quality-heading-rule" aria-hidden="true" />
            <p>{controlsCopy}</p>
          </div>
          <ul className="quality-control-grid">
            {controlBlocks.map((block) => (
              <li key={block.title} className="quality-control-item">
                <div className="quality-control-media">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
                    className="quality-image"
                  />
                </div>
                <div className="quality-control-content">
                  <h3>{block.title}</h3>
                  <p>{block.copy}</p>
                </div>
              </li>
            ))}
          </ul>
          <nav className="quality-related" aria-label={relatedAriaLabel}>
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </article>
  );
}

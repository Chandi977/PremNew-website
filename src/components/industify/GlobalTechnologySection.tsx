import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./global-technology-section.css";

const capabilities = [
  {
    title: "Computerised production equipment",
    description:
      "Automatic register and viscosity control support repeatable output on Prem Industries' computerised rotogravure line.",
    image:
      "/img/consistency-v2/infrastructure-10-9-colour-computerised-rotogravure-machine.jpg",
    alt: "Computerised rotogravure production line at Prem Industries",
    href: "/infrastructure",
    linkLabel: "Explore infrastructure",
  },
  {
    title: "In-house tooling and engineering",
    description:
      "Tool-room machining and technical support help maintain moulds and tools for ongoing manufacturing requirements.",
    image:
      "/img/consistency-v2/research-04-tool-room-machining-equipment.jpg",
    alt: "Tool-room machining equipment used for manufacturing support",
    href: "/research-and-development",
    linkLabel: "Explore research and development",
  },
  {
    title: "Testing and quality control",
    description:
      "Internal laboratories, testing equipment and specialist teams support consistent packaging and industrial manufacturing quality.",
    image:
      "/img/consistency-v2/research-05-prem-quality-testing-laboratory.jpg",
    alt: "Prem Industries quality-testing laboratory",
    href: "/quality",
    linkLabel: "Explore quality capabilities",
  },
] as const;

export function GlobalTechnologySection() {
  return (
    <section
      className="pm-global-tech-section"
      aria-labelledby="global-technology-title"
    >
      <div className="pm-global-tech-map" aria-hidden="true" />
      <div className="pm-global-tech-shell">
        <div className="pm-global-tech-heading-row">
          <h2 id="global-technology-title" className="pm-global-tech-heading">
            Advanced Technology Integration
          </h2>
          <p className="pm-global-tech-intro">
            Production equipment, in-house tooling and quality-control systems
            support repeatable manufacturing across Prem Industries.
          </p>
        </div>

        <div className="pm-global-tech-grid">
          {capabilities.map((capability) => (
            <article className="pm-global-tech-card" key={capability.title}>
              <Link
                className="pm-global-tech-media-link"
                href={capability.href}
                aria-label={capability.linkLabel}
              >
                <Image
                  className="pm-global-tech-image"
                  src={capability.image}
                  alt={capability.alt}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 20px), (max-width: 1040px) calc(50vw - 30px), 390px"
                />
              </Link>
              <div className="pm-global-tech-copy">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <Link className="pm-global-tech-link" href={capability.href}>
                  {capability.linkLabel}
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

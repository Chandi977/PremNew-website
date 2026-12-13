"use client";

import Image from "next/image";
import Link from "next/link";

const items = [
  {
    title: "Quality Assurance",
    description:
      "Manufacturing processes focused on consistent product quality and customer requirements.",
  },
  {
    title: "Process Efficiency",
    description:
      "Integrated manufacturing capabilities that support operational efficiency.",
  },
  {
    title: "Engineering Support",
    description:
      "Specialised technical expertise and in-house tooling maintenance.",
  },
  {
    title: "Production Reliability",
    description:
      "Manufacturing infrastructure designed to support large-scale customer requirements.",
  },
];

export function OperationalExcellence() {
  return (
    <section className="infra-section infra-operational" aria-labelledby="infra-operational-title">
      <div className="infra-container">
        <div className="infra-operational-grid">
          <div className="infra-operational-media">
            <div className="infra-operational-media-wrap">
              <Image
                src="/quality/hero-inspection.webp"
                alt="Quality inspection at Prem Industries India Limited manufacturing facility"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className="infra-image"
                loading="lazy"
              />
            </div>
          </div>
          <div className="infra-operational-content">
            <h2 id="infra-operational-title">Precision at Every Stage</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
            <ol className="infra-operational-list">
              {items.map((item, i) => (
                <li key={item.title} className="infra-operational-item">
                  <div className="infra-operational-head">
                    <span className="infra-operational-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="infra-operational-title">{item.title}</span>
                  </div>
                  <p className="infra-operational-description">{item.description}</p>
                  {i < items.length - 1 && (
                    <div className="infra-operational-separator" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            <p className="infra-operational-link">
              View our full quality approach{" "}
              <Link href="/quality">
                Quality & Compliance<span aria-hidden="true"> →</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";

export function InfrastructureCTA() {
  return (
    <section className="infra-section infra-cta" aria-labelledby="infra-cta-title">
      <div className="infra-cta-accent" aria-hidden="true" />
      <div className="infra-container">
        <div className="infra-cta-content">
          <div className="infra-cta-copy">
            <h2 id="infra-cta-title">Infrastructure Built for Industrial Growth</h2>
            <p>
              Partner with Prem Industries for manufacturing solutions backed by
              specialised infrastructure, engineering expertise and a commitment to
              quality.
            </p>
          </div>
          <div className="infra-cta-actions">
            <Link href="/contact" className="infra-cta-button infra-cta-button-primary">
              Contact Our Team
            </Link>
            <Link href="/products" className="infra-cta-button infra-cta-button-secondary">
              Explore Our Businesses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

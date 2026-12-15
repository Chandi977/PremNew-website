import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";

export function PartnershipHighlights() {
  return (
    <section
      className="clients-closing"
      aria-labelledby="clients-closing-heading"
    >
      <div className="site-shell-tight">
        <AboutSectionReveal>
          <div className="clients-closing-grid">
            <div className="clients-closing-copy">
              <h2
                id="clients-closing-heading"
                className="clients-closing-heading"
              >
                Partner With Prem Industries
              </h2>
              <p className="clients-closing-text">
                Since our first partnership with Dabur India in 1977, enterprise
                procurement teams have relied on our four manufacturing units in
                Delhi NCR for consistent quality and scalable B2B supply.
              </p>
            </div>

            <div className="clients-closing-actions">
              <Link href="/contact" className="clients-btn-primary">
                <span>Contact Our Team</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/infrastructure" className="clients-btn-secondary">
                <span>View Facilities</span>
              </Link>
            </div>
          </div>
        </AboutSectionReveal>
      </div>
    </section>
  );
}


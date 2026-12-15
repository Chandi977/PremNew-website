import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { NetworkHighlight } from "@/components/features/ClientDirectoryData";
import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";

interface ClientNetworkSummaryProps {
  highlights: NetworkHighlight[];
  totalClients?: number;
}

export function ClientNetworkSummary({
  highlights,
  totalClients,
}: ClientNetworkSummaryProps) {
  return (
    <section
      className="clients-network-summary"
      aria-labelledby="network-heading"
    >
      <div className="site-shell-tight">
        <AboutSectionReveal>
          <div className="clients-network-header">
            <div className="clients-network-heading-col">
              <h2 id="network-heading" className="clients-network-heading">
                Our Client Network
              </h2>
              <p className="clients-network-lede">
                Supporting enterprise procurement, OEM production schedules and
                pan-India distribution across corrugated packaging, flexible
                packaging, injection moulding and precision sheet metal.
              </p>
            </div>
            {totalClients ? (
              <div className="clients-network-stat">
                <span className="clients-network-count-number">
                  {totalClients}+
                </span>
                <span className="clients-network-count-label">
                  Published Client Brands
                </span>
              </div>
            ) : null}
          </div>
        </AboutSectionReveal>

        <AboutSectionReveal delay={0.08}>
          <div className="clients-network-pillars">
            {highlights.map((item) => (
              <div key={item.id} className="clients-network-pillar">
                <h3 className="clients-network-pillar-title">{item.label}</h3>
                <p className="clients-network-pillar-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </AboutSectionReveal>

        <AboutSectionReveal delay={0.14}>
          <div className="clients-network-cta-band">
            <div className="clients-network-cta-copy">
              <h3>Discuss a Manufacturing Partnership</h3>
              <p>
                Connect with our commercial and engineering teams to evaluate
                capacity, tooling and recurring supply programs.
              </p>
            </div>
            <Link href="/contact" className="clients-primary-cta">
              <span>Contact Our Team</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </AboutSectionReveal>
      </div>
    </section>
  );
}



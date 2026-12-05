import { AboutSectionReveal } from "@/components/about/AboutFirstFold";

interface ClientNetworkSummaryProps {
  highlights: Array<{ id: string; label: string }>;
  totalClients?: number;
}

export function ClientNetworkSummary({
  highlights,
  totalClients,
}: ClientNetworkSummaryProps) {
  return (
    <section className="clients-network-summary" aria-labelledby="network-heading">
      <AboutSectionReveal>
        <div className="clients-network-content">
          <div className="clients-network-heading-wrapper">
            <h2 id="network-heading" className="clients-network-heading">
              Our Client Network
            </h2>
          </div>
          <div className="clients-network-highlights">
            {highlights.map((item) => (
              <div key={item.id} className="clients-network-item">
                <span className="clients-network-label">{item.label}</span>
              </div>
            ))}
            {totalClients && (
              <div className="clients-network-count">
                <span className="clients-network-count-number">
                  {totalClients}
                </span>
                <span className="clients-network-count-label">
                  Client brands
                </span>
              </div>
            )}
          </div>
        </div>
      </AboutSectionReveal>
    </section>
  );
}

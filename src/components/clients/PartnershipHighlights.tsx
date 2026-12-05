import { AboutSectionReveal } from "@/components/about/AboutFirstFold";

interface PartnershipHighlightsProps {
  highlights: Array<{ id: string; label: string }>;
}

export function PartnershipHighlights({
  highlights,
}: PartnershipHighlightsProps) {
  return (
    <section className="clients-partnerships" aria-labelledby="partnerships-heading">
      <div className="site-shell-tight">
        <AboutSectionReveal>
          <h2 id="partnerships-heading" className="clients-partnerships-heading">
            Why Leading Brands Work With Us
          </h2>
        </AboutSectionReveal>
        <AboutSectionReveal delay={0.08}>
          <div className="clients-partnerships-grid">
            {highlights.map((item) => (
              <div key={item.id} className="clients-partnership-item">
                <span className="clients-partnership-label">{item.label}</span>
              </div>
            ))}
          </div>
        </AboutSectionReveal>
      </div>
    </section>
  );
}

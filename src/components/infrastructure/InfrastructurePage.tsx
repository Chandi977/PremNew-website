"use client";

import { infrastructureStats } from "./data";

import "./infrastructure.css";
import { InfrastructureHero } from "./InfrastructureHero";
import { InfrastructureOverview } from "./InfrastructureOverview";
import { InfrastructureStats } from "./InfrastructureStats";
import { ManufacturingUnitNavigation } from "./ManufacturingUnitNavigation";
import { ManufacturingUnitSection } from "./ManufacturingUnitSection";
import { manufacturingUnits } from "./data";
import { ManufacturingTechnologySlider } from "./ManufacturingTechnologySlider";
import { OperationalExcellence } from "./OperationalExcellence";
import { SustainableInfrastructure } from "./SustainableInfrastructure";
import { ManufacturingLocations } from "./ManufacturingLocations";
import { InfrastructureGallery } from "./InfrastructureGallery";
import { InfrastructureCTA } from "./InfrastructureCTA";

export function InfrastructurePage({
  title,
  lede,
  heroImage,
  heroImageAlt,
}: {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
}) {
  const overviewParagraphs = [
    "Established in 1966, Prem Industries India Limited has developed a diversified manufacturing infrastructure designed to meet the evolving requirements of modern industries.",
    "Spread across four specialised manufacturing units in Ghaziabad, Greater Noida and Dadri, our facilities combine advanced machinery, integrated production processes and technical expertise to support efficient and reliable manufacturing.",
    "Through continued investment in technology, engineering and process improvement, we strive to deliver consistent quality and dependable manufacturing solutions.",
  ];

  return (
    <article className="infrastructure-page">
      <nav
        aria-label="Breadcrumb"
        className="infra-breadcrumb-wrap"
      >
        <div className="infra-container">
          <ol className="infra-breadcrumb-list">
            <li>
              <a href="/">Home</a>
            </li>
            <li aria-current="page">Infrastructure</li>
          </ol>
        </div>
      </nav>

      <InfrastructureHero
        title={title}
        lede={lede}
        heroImage={heroImage}
        heroImageAlt={heroImageAlt}
      />

      <section className="infra-section" aria-labelledby="infra-overview-title">
        <InfrastructureOverview
          heading="Manufacturing Excellence at Scale"
          paragraphs={overviewParagraphs}
          imageSrc="/sheetmetal/infrastructure/bg.jpg"
          imageAlt="Aerial view of Prem Industries manufacturing facility"
        />
      </section>

      <section
        className="infra-section"
        aria-labelledby="infra-units-title"
        id="manufacturing-facilities"
      >
        <div className="infra-container">
          <div className="infra-section-head">
            <h2 id="infra-units-title">Our Manufacturing Facilities</h2>
            <div className="infra-heading-rule" aria-hidden="true" />
            <p>
              Four specialised facilities, bringing together manufacturing
              capabilities, technical expertise and industrial excellence.
            </p>
          </div>
          <ManufacturingUnitNavigation />
        </div>
        {manufacturingUnits.map((unit) => (
          <ManufacturingUnitSection key={unit.id} unit={unit} />
        ))}
      </section>

      <ManufacturingTechnologySlider />

      <OperationalExcellence />

      <SustainableInfrastructure />

      <ManufacturingLocations />

      <InfrastructureGallery />

      <InfrastructureCTA />
    </article>
  );
}
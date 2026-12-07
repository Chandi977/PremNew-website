import type { Metadata } from "next";

import SectionReveal from "@/components/common/SectionReveal";
import { sheetMetalMetadata } from "@/app/_shared/pages/sheet-metal";
import HeroTwo from "@/components/sheetmetal/hero";
import AboutTwo from "@/components/sheetmetal/about";
import FabricationProcess from "@/components/sheetmetal/fabrication";
import Infrastructure from "@/components/sheetmetal/infrastructure";
import CorporateVideo from "@/components/sheetmetal/corporate";
import SustainabilitySection from "@/components/sheetmetal/sustainability";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = sheetMetalMetadata;

export default function SheetMetalPage() {
  return (
    <div className="intro-shell space-y-16">
      <SeoPageScripts
        route="/sheet-metal-components"
        title="Sheet Metal Components | Prem Industries"
        description="Precision sheet metal component capability including alloyed steel single and double crank shaft with reverse operation and pneumatic presses, 45 MT to 315 MT machines, servo de-coiler units, powder coating and a complete tool room facility."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sheet Metal Components", href: "/sheet-metal-components" },
        ]}
        image="/sheetmetal/press-new.jpg"
      />
      <HeroTwo />
      <SectionReveal>
        <AboutTwo />
      </SectionReveal>
      <SectionReveal>
        <FabricationProcess />
      </SectionReveal>
      <SectionReveal>
        <Infrastructure />
      </SectionReveal>
      <SectionReveal>
        <CorporateVideo />
      </SectionReveal>
      <SectionReveal>
        <SustainabilitySection />
      </SectionReveal>
    </div>
  );
}

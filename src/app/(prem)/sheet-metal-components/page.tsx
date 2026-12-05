import type { Metadata } from "next";

import SectionReveal from "@/components/common/SectionReveal";
import { sheetMetalMetadata } from "@/lib/pages/sheet-metal";
import HeroTwo from "@/components/sheetmetal/hero";
import AboutTwo from "@/components/sheetmetal/about";
import FabricationProcess from "@/components/sheetmetal/fabrication";
import Infrastructure from "@/components/sheetmetal/infrastructure";
import CorporateVideo from "@/components/sheetmetal/corporate";
import SustainabilitySection from "@/components/sheetmetal/sustainability";

export const metadata: Metadata = sheetMetalMetadata;

export default function SheetMetalPage() {
  return (
    <div className="intro-shell space-y-16">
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

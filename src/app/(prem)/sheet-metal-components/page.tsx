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
      <p className="product-seo-intro">Prem Industries is a Sheet Metal Components Manufacturer in India and Precision Sheet Metal Components Manufacturer serving OEM, automotive, industrial, construction, appliance and electronics sectors. We are a Custom Sheet Metal Components Manufacturer and OEM Sheet Metal Components Manufacturer offering Pressed Sheet Metal Components Manufacturer capabilities. Our Sheet Metal Fabrication Delhi NCR services include Sheet metal parts manufacturer in Delhi NCR production with OEM sheet metal supplier in Delhi NCR partnerships. We supply Automotive Sheet Metal Components Manufacturer products, Appliance Sheet Metal Parts Manufacturer components, Sheet metal parts for consumer appliances solutions, Electronics Sheet Metal Enclosure Manufacturer housings, Sheet metal housing for electronics designs, Custom electronics enclosure manufacturer products, Construction Sheet Metal Components Manufacturer components, Industrial Sheet Metal Components Manufacturer parts, Heavy duty sheet metal components products, Custom industrial sheet metal parts fabrication, Industrial equipment sheet metal manufacturer solutions, and Precision Sheet Metal Components Manufacturer output for all industrial applications.</p>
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

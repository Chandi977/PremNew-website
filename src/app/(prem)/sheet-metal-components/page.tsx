import type { Metadata } from "next";

import SectionReveal from "@/components/common/SectionReveal";
import HeroTwo from "@/components/sheetmetal/hero";
import AboutTwo from "@/components/sheetmetal/about";
import FabricationProcess from "@/components/sheetmetal/fabrication";
import Infrastructure from "@/components/sheetmetal/infrastructure";
import CorporateVideo from "@/components/sheetmetal/corporate";
import SustainabilitySection from "@/components/sheetmetal/sustainability";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Sheet Metal Components Manufacturer in India | Prem Industries",
  description: "Prem Industries India Limited is a sheet metal components manufacturer in India, delivering precision sheet metal fabrication and OEM sheet metal components for automotive, appliance, construction, electronics and industrial applications. Its integrated workflow spans steel-coil handling, cutting, blanking, punching, bending, forming and deep drawing through a mechanical and hydraulic press shop, supporting high-volume repeat production with dimensional accuracy and consistent quality.",
  alternates: { canonical: "/sheet-metal-components" },
  keywords: ["Sheet Metal Components Manufacturer in India", "Precision Sheet Metal Components Manufacturer", "Custom Sheet Metal Components Manufacturer", "OEM Sheet Metal Components Manufacturer", "Pressed Sheet Metal Components Manufacturer", "Sheet Metal Fabrication Delhi NCR", "Sheet metal parts manufacturer in Delhi NCR", "OEM sheet metal supplier in Delhi NCR", "Automotive Sheet Metal Components Manufacturer", "Appliance Sheet Metal Parts Manufacturer", "Appliance sheet metal parts manufacturer", "Sheet metal parts for consumer appliances", "Electronics Sheet Metal Enclosure Manufacturer", "Sheet metal housing for electronics", "Custom electronics enclosure manufacturer", "Construction Sheet Metal Components Manufacturer", "Industrial Sheet Metal Components Manufacturer", "Heavy duty sheet metal components", "Custom industrial sheet metal parts", "Industrial equipment sheet metal manufacturer", "Sheet metal press shop services", "Precision sheet metal fabrication", "Custom sheet metal manufacturing", "Sheet metal parts manufacturer"],
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Sheet Metal Components Manufacturer in India | Prem Industries", description: "Prem Industries India Limited is a sheet metal components manufacturer in India, delivering precision sheet metal fabrication and OEM sheet metal components for automotive, appliance, construction, electronics and industrial applications. Its integrated workflow spans steel-coil handling, cutting, blanking, punching, bending, forming and deep drawing through a mechanical and hydraulic press shop, supporting high-volume repeat production with dimensional accuracy and consistent quality.", url: "/sheet-metal-components", images: [{ url: "/sheetmetal/press-new.webp", width: 1200, height: 630, alt: "Sheet Metal Components Manufacturer in India | Prem Industries" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Sheet Metal Components Manufacturer in India | Prem Industries", description: "Prem Industries India Limited is a sheet metal components manufacturer in India, delivering precision sheet metal fabrication and OEM sheet metal components for automotive, appliance, construction, electronics and industrial applications. Its integrated workflow spans steel-coil handling, cutting, blanking, punching, bending, forming and deep drawing through a mechanical and hydraulic press shop, supporting high-volume repeat production with dimensional accuracy and consistent quality.", images: ["/sheetmetal/press-new.webp"] },
};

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
        image="/sheetmetal/press-new.webp"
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

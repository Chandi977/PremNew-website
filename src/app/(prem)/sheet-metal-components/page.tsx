import type { Metadata } from "next";

import { sheetMetalMetadata } from "@/lib/pages/sheet-metal";
import HeroTwo from "@/components/sheetmetal/hero";
import AboutTwo from "@/components/sheetmetal/about";
import FabricationProcess from "@/components/sheetmetal/fabrication";
import Infrastructure from "@/components/sheetmetal/infrastructure";
import CorporateVideo from "@/components/sheetmetal/corporate";
import Clients from "@/components/sheetmetal/clients";
import SustainabilitySection from "@/components/sheetmetal/sustainability";

export const metadata: Metadata = sheetMetalMetadata;

export default function SheetMetalPage() {
  return (
    <div className="intro-shell">
      <HeroTwo />
      <AboutTwo />
      <FabricationProcess />
      <Infrastructure />
      <CorporateVideo />
      <Clients />
      <SustainabilitySection />
    </div>
  );
}

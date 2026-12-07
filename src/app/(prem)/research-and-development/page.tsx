import type { Metadata } from "next";

import RedesignedResearchDevelopmentPage from "@/components/research-development/ResearchDevelopmentPage";
import {
  researchDevelopmentBreadcrumb,
  researchDevelopmentMetadata,
} from "@/app/_shared/pages/research-development";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  ...researchDevelopmentMetadata,
  keywords: [
    "research and development manufacturing India",
    "product engineering India",
    "process optimisation manufacturing",
    "material innovation packaging India",
    "R&D injection moulding India",
    "R&D sheet metal manufacturing",
    "Prem Industries research and development",
  ],
};

export default function ResearchAndDevelopmentPage() {
  return (
    <>
      <SeoPageScripts
        route="/research-and-development"
        title="Research & Development | Industrial Innovation | Prem Industries"
        description="Explore Prem Industries' approach to research and development, product engineering, material innovation and manufacturing process optimisation across packaging, injection moulding and sheet metal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Research & Development", href: "/research-and-development" },
        ]}
        image="/home/Innovation.jpg"
      />
      <RedesignedResearchDevelopmentPage />
    </>
  );
}

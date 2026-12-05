import RedesignedResearchDevelopmentPage from "@/components/research-development/ResearchDevelopmentPage";
import {
  researchDevelopmentBreadcrumb,
  researchDevelopmentMetadata,
} from "@/lib/pages/research-development";

export const metadata = researchDevelopmentMetadata;

export default function ResearchAndDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(researchDevelopmentBreadcrumb),
        }}
      />
      <RedesignedResearchDevelopmentPage />
    </>
  );
}

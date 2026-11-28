import RedesignedResearchDevelopmentPage from "@/components/research-development/ResearchDevelopmentPage";
import {
  researchDevelopmentBreadcrumb,
  researchDevelopmentMetadata,
  researchDevelopmentPageData,
} from "@/lib/pages/research-development";

export const metadata = researchDevelopmentMetadata;

const { hero } = researchDevelopmentPageData;

export default function ResearchAndDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(researchDevelopmentBreadcrumb),
        }}
      />
      <RedesignedResearchDevelopmentPage
        title={hero.title}
        lede={hero.lede}
        heroImage={hero.image.src}
        heroImageAlt={hero.image.alt}
      />
    </>
  );
}

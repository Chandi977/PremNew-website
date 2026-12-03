import { siteConfig } from "@/lib/site";

import RedesignedResearchDevelopmentPage from "@/components/research-development/ResearchDevelopmentPage";
import {
  researchDevelopmentBreadcrumb,
  researchDevelopmentMetadata,
  researchDevelopmentPageData,
} from "@/lib/pages/research-development";

export const metadata = researchDevelopmentMetadata;

const { hero } = researchDevelopmentPageData;

const breadcrumbItems = researchDevelopmentBreadcrumb.itemListElement as unknown as Array<{
  name: string;
  item: string;
}>;

function toPathname(fullUrl: string): string {
  return fullUrl.replace(siteConfig.url, "");
}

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
        breadcrumbs={breadcrumbItems.map((item) => ({
          label: item.name,
          href: toPathname(item.item),
        }))}
      />
    </>
  );
}

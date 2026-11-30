import Link from "next/link";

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
      <nav aria-label="Breadcrumb" className="rd-breadcrumb">
        <ol>
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={item.name} className="rd-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <>
                    <Link href={toPathname(item.item)}>{item.name}</Link>
                    <span className="rd-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <RedesignedResearchDevelopmentPage
        title={hero.title}
        lede={hero.lede}
        heroImage={hero.image.src}
        heroImageAlt={hero.image.alt}
      />
    </>
  );
}

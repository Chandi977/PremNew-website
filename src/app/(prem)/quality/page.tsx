import Link from "next/link";

import { siteConfig } from "@/lib/site";

import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";
import QualityPage from "@/components/quality/QualityPage";

const route = "/quality" as const;

export const metadata = infoPageMetadata(route);

export default function QualityPageRoute() {
  const page = getInfoPage(route);

  const breadcrumbItems = [
    { name: "Home", item: "/" },
    { name: "Capabilities", item: "/infrastructure" },
    { name: page.navLabel, item: route },
  ];

  function toPathname(fullUrl: string): string {
    return fullUrl.replace(siteConfig.url, "");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(page.navLabel) }}
      />
      <nav aria-label="Breadcrumb" className="quality-breadcrumb">
        <ol>
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={item.name} className="quality-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <>
                    <Link href={toPathname(item.item)}>{item.name}</Link>
                    <span className="quality-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <QualityPage
        title={page.title}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </>
  );
}

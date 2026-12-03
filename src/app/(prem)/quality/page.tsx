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
      <QualityPage
        title={page.title}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
        breadcrumbs={breadcrumbItems.map((item) => ({
          label: item.name,
          href: toPathname(item.item),
        }))}
      />
    </>
  );
}

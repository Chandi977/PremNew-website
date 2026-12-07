import { siteConfig } from "@/app/_shared/site";

import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import QualityPage from "@/components/quality/QualityPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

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
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={breadcrumbItems.map((item) => ({
          label: item.name,
          href: toPathname(item.item),
        }))}
        image={page.heroImage}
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

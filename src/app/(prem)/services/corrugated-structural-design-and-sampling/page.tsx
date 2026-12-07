
import PdfInfoPage from "@/components/pages/PdfInfoPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const route = "/services/corrugated-structural-design-and-sampling" as const;

export const metadata = infoPageMetadata(route);

export default function CorrugatedDesignPage() {
  const page = getInfoPage(route);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/infrastructure" },
    { label: "Packaging & Printing", href: route },
  ];

  return (
    <>
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={breadcrumbItems}
        image={page.heroImage}
      />
      <PdfInfoPage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
        sections={page.sections}
        heroVariant="capability"
        breadcrumbs={breadcrumbItems}
      />
    </>
  );
}

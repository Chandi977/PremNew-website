
import PdfInfoPage from "@/components/pages/PdfInfoPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/services/corrugated-structural-design-and-sampling" as const;

export const metadata = infoPageMetadata(route);

export default function CorrugatedDesignPage() {
  const page = getInfoPage(route);

  return (
    <>
      <PdfInfoPage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
        sections={page.sections}
        heroVariant="capability"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Packaging & Printing", href: route },
        ]}
      />
    </>
  );
}

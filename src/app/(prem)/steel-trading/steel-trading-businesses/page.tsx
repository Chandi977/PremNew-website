import PdfInfoPage from "@/components/pages/PdfInfoPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/steel-trading/steel-trading-businesses" as const;

export const metadata = infoPageMetadata(route);

export default function SteelTradingBusinessesPage() {
  const page = getInfoPage(route);

  return (
    <>
      <PdfInfoPage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
        sections={page.sections}
      />
    </>
  );
}

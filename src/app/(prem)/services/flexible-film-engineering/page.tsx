
import PdfInfoPage from "@/components/pages/PdfInfoPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const route = "/services/flexible-film-engineering" as const;

export const metadata = infoPageMetadata(route);

export default function FlexibleFilmEngineeringPage() {
  const page = getInfoPage(route);

  return (
    <>
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Flexible Film Engineering", href: route },
        ]}
        image={page.heroImage}
      />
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

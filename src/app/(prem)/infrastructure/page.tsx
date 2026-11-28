
import RedesignedInfrastructurePage from "@/components/infrastructure/InfrastructurePage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/infrastructure" as const;

export const metadata = infoPageMetadata(route);

export default function InfrastructurePage() {
  const page = getInfoPage(route);

  return (
    <>
      <RedesignedInfrastructurePage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </>
  );
}

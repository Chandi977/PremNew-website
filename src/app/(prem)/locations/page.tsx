import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";
import LocationsPageView from "@/components/locations/LocationsPage";

const route = "/locations" as const;

export const metadata = infoPageMetadata(route);

export default function LocationsPage() {
  const page = getInfoPage(route);

  return (
    <div className="locations-page">
      <LocationsPageView
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </div>
  );
}
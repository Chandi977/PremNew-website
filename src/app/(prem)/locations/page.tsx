import LocationsPageView from "@/components/locations/LocationsPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/locations" as const;

export const metadata = infoPageMetadata(route);

export default function LocationsPage() {
  const page = getInfoPage(route);

  return <LocationsPageView title={page.title} />;
}

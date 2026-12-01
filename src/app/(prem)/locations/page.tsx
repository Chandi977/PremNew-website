import { infoPageMetadata } from "@/lib/info-pages";
import LocationsPageView from "@/components/locations/LocationsPage";

const route = "/locations" as const;

export const metadata = infoPageMetadata(route);

export default function LocationsPage() {
  return (
    <div className="locations-page">
      <LocationsPageView />
    </div>
  );
}
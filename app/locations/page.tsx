import LocationsView from "../_views/LocationsView";
import { pageMetadata } from "../_i18n/meta";

export const metadata = pageMetadata("/locations");

export default function LocationsPage() {
  return <LocationsView lang="en" />;
}

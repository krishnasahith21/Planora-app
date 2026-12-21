import CatalogPage from "./CatalogPage";
import { venueItems } from "./catalogData";

export default function Venues() {
  return (
    <CatalogPage
      storageKey="planora-venues"
      category="Venues"
      title="Venues"
      description="Find and manage places for your events."
      actionLabel="Add venue"
      searchPlaceholder="Search venues..."
      items={venueItems}
    />
  );
}

import CatalogPage from "./CatalogPage";
import { hotelItems } from "./catalogData";

export default function Hotels() {
  return (
    <CatalogPage
      storageKey="planora-hotels"
      category="Hotels"
      title="Hotels"
      description="Browse and manage stays for your upcoming trips."
      actionLabel="Add hotel"
      searchPlaceholder="Search hotels..."
      items={hotelItems}
    />
  );
}

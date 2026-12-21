import CatalogPage from "./CatalogPage";
import { vendorItems } from "./catalogData";

export default function Vendors() {
  return (
    <CatalogPage
      storageKey="planora-vendors"
      category="Vendors"
      title="Vendors & Services"
      description="Browse and manage your event service providers."
      actionLabel="Add vendor"
      searchPlaceholder="Search vendors..."
      items={vendorItems}
    />
  );
}

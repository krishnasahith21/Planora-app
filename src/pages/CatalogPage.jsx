import { useMemo, useState } from "react";
import { Search, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeading from "./PageHeading";
import PrimaryButton from "./PrimaryButton";
import { defaultExpenses } from "./budgetData";
import usePersistentState from "../hooks/usePersistentState";
import { useAppUi } from "../ui/useAppUi";
import { pathForPage } from "../pageRoutes";

export default function CatalogPage({
  storageKey,
  title,
  description,
  actionLabel,
  searchPlaceholder,
  items,
  category,
}) {
  const [catalog, setCatalog] = usePersistentState(storageKey, items);
  const [, setExpenseList] = usePersistentState(
    "planora-expenses",
    defaultExpenses,
  );
  const navigate = useNavigate();
  const { openDialog, notify, catalogSearch } = useAppUi();
  const [query, setQuery] = useState(() =>
    catalogSearch?.category === category ? catalogSearch.term : "",
  );
  const [filter, setFilter] = useState("");
  const filters = useMemo(
    () => [...new Set(catalog.map((item) => item.detail.split(",")[0]))],
    [catalog],
  );
  const filteredItems = catalog.filter((item) => {
    const matchesText = `${item.name} ${item.detail}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesFilter = !filter || item.detail.startsWith(filter);
    return matchesText && matchesFilter;
  });

  function addCatalogItem() {
    openDialog({
      title: `Add ${actionLabel.replace("Add ", "")}`,
      fields: [
        { name: "name", label: "Name", placeholder: "Enter a name" },
        { name: "detail", label: "Location or service", placeholder: "City or service type" },
        { name: "price", label: "Price", placeholder: "Enter price" },
        { name: "rating", label: "Rating", type: "number", min: "1", step: "0.1", value: "4.5" },
      ],
      submitLabel: "Add",
      onSubmit: (values) => {
        setCatalog((current) => [
          {
            ...values,
            rating: values.rating || "4.5",
            image: items[0]?.image || "photo-1519167758481-83f550bb49b3",
          },
          ...current,
        ]);
        notify(`${values.name} added.`);
      },
    });
  }

  function addToTracker(item) {
    const amount = Number(String(item.price || "").replace(/[^\d]/g, ""));
    if (!Number.isFinite(amount) || amount <= 0) {
      notify(`Could not add ${item.name}: its price is unavailable.`);
      return;
    }

    setExpenseList((current) => [
      {
        id: crypto.randomUUID(),
        name: item.name,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        }),
        amount,
      },
      ...current,
    ]);
    navigate(pathForPage("Budget Tracker"));
  }

  return (
    <>
      <PageHeading
        title={title}
        description={description}
        action={<PrimaryButton onClick={addCatalogItem}>{actionLabel}</PrimaryButton>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <label className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 flex-1 shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input
            className="outline-none w-full text-sm"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select
          aria-label="Filter by location or type"
          className="bg-white rounded-xl px-4 py-3 text-sm shadow-sm"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="">All locations/types</option>
          {filters.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <article key={item.name} className="bg-white rounded-2xl p-3 shadow-sm">
            <img
              src={`https://images.unsplash.com/${item.image}?w=800`}
              alt={item.name}
              className="w-full h-44 rounded-xl object-cover"
            />
            <div className="p-2">
              <div className="flex justify-between gap-3">
                <h2 className="font-bold">{item.name}</h2>
                <span className="text-amber-500 text-sm">★ {item.rating}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{item.detail}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="font-semibold text-sm">{item.price}</span>
                <button
                  onClick={() =>
                    openDialog({
                      title: item.name,
                      description: `${item.detail} · ${item.price} · Rated ${item.rating}/5`,
                      fields: [],
                      submitLabel: "Close",
                    })
                  }
                  className="text-violet-700 text-sm font-semibold"
                >
                  View details
                </button>
              </div>
              <button
                onClick={() => addToTracker(item)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
              >
                <Wallet size={16} />
                Add to tracker
              </button>
              <button
                onClick={() =>
                  openDialog({
                    title: `Remove ${item.name}?`,
                    description: "This item will be removed from this browser's saved list.",
                    fields: [],
                    cancelLabel: "Keep",
                    submitLabel: "Remove",
                    onSubmit: () => {
                      setCatalog((current) =>
                        current.filter((entry) => entry.name !== item.name),
                      );
                      notify(`${item.name} removed.`);
                    },
                  })
                }
                className="mt-3 text-xs text-red-600"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      {filteredItems.length === 0 && (
        <p className="rounded-xl bg-white p-6 text-center text-sm text-gray-500">
          No matching results. Try a different search or add an item.
        </p>
      )}
    </>
  );
}

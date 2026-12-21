import { useState } from "react";
import {
  BookmarkPlus,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  Wallet,
} from "lucide-react";
import { AIPlanner as PlannerWidget } from "../DashboardSections";
import usePersistentState from "../hooks/usePersistentState";
import PageHeading from "./PageHeading";
import { useAppUi } from "../ui/useAppUi";

const popularDestinations = [
  ["Bali", "Indonesia", "photo-1537996194471-e657df975ab4"],
  ["Paris", "France", "photo-1502602898657-3e91760cbb34"],
  ["Dubai", "UAE", "photo-1512453979798-5ea266f8880c"],
  ["Tokyo", "Japan", "photo-1493976040374-85c8e12f0c0e"],
  ["Goa", "India", "photo-1512343879784-a960bf40e7f2"],
];

const readyMadePlans = [
  {
    id: "bali",
    title: "Bali Island Escape",
    destination: "Bali, Indonesia",
    days: 5,
    image: "photo-1537996194471-e657df975ab4",
    hotel: "Alaya Resort Ubud",
    food: "Nasi goreng, satay, and fresh seafood in Jimbaran",
    budget: 65000,
    itinerary: [
      "Day 1 — Ubud Palace, art market, and a local warung",
      "Day 2 — Tegallalang rice terraces and Tirta Empul",
      "Day 3 — Mount Batur sunrise and hot springs",
      "Day 4 — Uluwatu Temple and sunset kecak dance",
      "Day 5 — Jimbaran beach and seafood dinner",
    ],
  },
  {
    id: "paris",
    title: "Paris Highlights",
    destination: "Paris, France",
    days: 4,
    image: "photo-1502602898657-3e91760cbb34",
    hotel: "Hôtel Le Six",
    food: "Croissants, crêpes, French bistro dishes, and a bakery picnic",
    budget: 120000,
    itinerary: [
      "Day 1 — Île de la Cité, Notre-Dame area, and a Seine walk",
      "Day 2 — Louvre, Tuileries Garden, and the Eiffel Tower",
      "Day 3 — Montmartre, Sacré-Cœur, and a neighborhood café",
      "Day 4 — Musée d'Orsay and a picnic by the Seine",
    ],
  },
  {
    id: "dubai",
    title: "Dubai City & Desert",
    destination: "Dubai, UAE",
    days: 4,
    image: "photo-1512453979798-5ea266f8880c",
    hotel: "Rove Downtown",
    food: "Emirati machboos, shawarma, and a traditional souk dinner",
    budget: 95000,
    itinerary: [
      "Day 1 — Downtown Dubai, Dubai Mall, and Burj Khalifa",
      "Day 2 — Al Fahidi, Dubai Creek, and the old souks",
      "Day 3 — Desert safari and evening camp",
      "Day 4 — Jumeirah Beach and Madinat Jumeirah",
    ],
  },
  {
    id: "tokyo",
    title: "Tokyo Culture & Food",
    destination: "Tokyo, Japan",
    days: 5,
    image: "photo-1493976040374-85c8e12f0c0e",
    hotel: "Hotel Gracery Shinjuku",
    food: "Ramen, sushi, tempura, and snacks at Tsukiji Outer Market",
    budget: 110000,
    itinerary: [
      "Day 1 — Asakusa, Sensō-ji, and Nakamise-dori",
      "Day 2 — Meiji Shrine, Harajuku, and Shibuya Crossing",
      "Day 3 — Tsukiji Outer Market and teamLab Planets",
      "Day 4 — Shinjuku Gyoen and an evening in Shinjuku",
      "Day 5 — Ueno Park and Ameya-Yokochō market",
    ],
  },
  {
    id: "goa",
    title: "Goa Beaches & Heritage",
    destination: "Goa, India",
    days: 4,
    image: "photo-1512343879784-a960bf40e7f2",
    hotel: "Taj Cidade de Goa Heritage",
    food: "Goan fish curry, xacuti, bebinca, and beachside seafood",
    budget: 55000,
    itinerary: [
      "Day 1 — Fontainhas, Panaji, and the Mandovi riverfront",
      "Day 2 — Old Goa churches and a local Goan lunch",
      "Day 3 — Candolim beach and Fort Aguada",
      "Day 4 — Anjuna market and a relaxed beach afternoon",
    ],
  },
];

const formatBudget = (budget) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(budget);

function PlanCard({ plan, onAdd, onEdit, onRemove }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <img
        src={`https://images.unsplash.com/${plan.image}?w=800`}
        alt={plan.destination}
        className="h-44 w-full object-cover"
      />
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold">{plan.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <MapPin size={15} /> {plan.destination}
            </p>
          </div>
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {plan.days} days
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Hotel suggestion</span>
            <br />
            {plan.hotel}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Local food</span>
            <br />
            {plan.food}
          </p>
        </div>

        <div className="mt-4 rounded-xl bg-violet-50 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-violet-800">
            <CalendarDays size={16} /> Suggested itinerary
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
            {plan.itinerary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
            <Wallet size={16} />
            {formatBudget(plan.budget)}
            <span className="font-normal text-gray-500">/ person*</span>
          </p>
          <div className="flex gap-2">
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 size={15} /> Remove
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50"
              >
                <Pencil size={15} /> Edit
              </button>
            )}
            {onAdd && (
              <button
                type="button"
                onClick={onAdd}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-800"
              >
                <BookmarkPlus size={16} /> Add to My Plans
              </button>
            )}
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          *Estimated local costs; flights not included.
        </p>
      </div>
    </article>
  );
}

export default function AIPlanner() {
  const [showAll, setShowAll] = useState(false);
  const [myPlans, setMyPlans] = usePersistentState("planora-my-plans", []);
  const { setPlannerPrompt, notify, openDialog } = useAppUi();

  function addToMyPlans(plan) {
    setMyPlans((current) => [
      ...current,
      { ...plan, id: crypto.randomUUID(), templateId: plan.id },
    ]);
    notify(`${plan.title} added to My Plans.`);
  }

  function editPlan(plan) {
    openDialog({
      title: `Edit ${plan.title}`,
      description: "Customize this plan before saving it to My Plans.",
      fields: [
        { name: "title", label: "Plan name", value: plan.title },
        {
          name: "days",
          label: "Trip duration (days)",
          type: "number",
          min: 1,
          value: plan.days,
        },
        { name: "hotel", label: "Hotel suggestion", value: plan.hotel },
        { name: "food", label: "Food plan", value: plan.food },
        {
          name: "budget",
          label: "Estimated local budget per person (INR)",
          type: "number",
          min: 0,
          step: 1000,
          value: plan.budget,
        },
        {
          name: "itinerary",
          label: "Daily itinerary (one day per line)",
          type: "textarea",
          rows: 5,
          value: plan.itinerary.join("\n"),
        },
      ],
      submitLabel: "Save to My Plans",
      onSubmit: (values) => {
        const editedPlan = {
          ...plan,
          id: crypto.randomUUID(),
          templateId: plan.id,
          title: values.title.trim(),
          days: Number(values.days),
          hotel: values.hotel.trim(),
          food: values.food.trim(),
          budget: Number(values.budget),
          itinerary: values.itinerary
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        };
        setMyPlans((current) => [...current, editedPlan]);
        notify(`${editedPlan.title} saved to My Plans.`);
      },
    });
  }

  function removePlan(plan) {
    openDialog({
      title: `Remove ${plan.title} from My Plans?`,
      fields: [],
      cancelLabel: "Keep plan",
      submitLabel: "Remove",
      onSubmit: () => {
        setMyPlans((current) => current.filter((entry) => entry.id !== plan.id));
        notify("Plan removed from My Plans.");
      },
    });
  }

  return (
    <>
      <PageHeading
        title="AI Trip Planner"
        description="Tell us what you love. We'll help plan your next trip."
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <PlannerWidget />
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Popular destinations</h2>
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="text-sm font-semibold text-violet-700"
            >
              {showAll ? "Show fewer" : "See all"}
            </button>
          </div>
          <div className="space-y-3">
            {popularDestinations
              .slice(0, showAll ? undefined : 3)
              .map(([city, country, image]) => (
                <div key={city} className="flex items-center gap-3">
                  <img
                    src={`https://images.unsplash.com/${image}?w=300`}
                    alt={city}
                    className="h-14 w-16 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{city}</p>
                    <p className="text-xs text-gray-500">{country}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPlannerPrompt(`Plan a trip to ${city}`);
                      notify(`${city} added to your trip-planning prompt.`);
                    }}
                    className="ml-auto text-sm text-violet-700"
                  >
                    Plan →
                  </button>
                </div>
              ))}
          </div>
        </section>
      </div>

      <section className="mt-8">
        <div className="mb-4">
          <h2 className="text-xl font-bold">Ready-Made Plans</h2>
          <p className="mt-1 text-sm text-gray-500">
            Destination-specific itineraries, hotel ideas, local food, and estimated budgets.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {readyMadePlans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onAdd={() => addToMyPlans(plan)}
              onEdit={() => editPlan(plan)}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4">
          <h2 className="text-xl font-bold">My Plans</h2>
          <p className="mt-1 text-sm text-gray-500">
            Plans you saved, including any edits you made before adding them.
          </p>
        </div>
        {myPlans.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {myPlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onRemove={() => removePlan(plan)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-500">
            No saved plans yet. Add a ready-made plan or edit one to make it yours.
          </div>
        )}
      </section>
    </>
  );
}

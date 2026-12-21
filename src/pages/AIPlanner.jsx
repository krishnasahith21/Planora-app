import { useState } from "react";
import { AIPlanner as PlannerWidget } from "../DashboardSections";
import PageHeading from "./PageHeading";
import { useAppUi } from "../ui/useAppUi";

const popularDestinations = [
  ["Bali", "Indonesia", "photo-1537996194471-e657df975ab4"],
  ["Paris", "France", "photo-1502602898657-3e91760cbb34"],
  ["Dubai", "UAE", "photo-1512453979798-5ea266f8880c"],
  ["Tokyo", "Japan", "photo-1493976040374-85c8e12f0c0e"],
  ["Goa", "India", "photo-1512343879784-a960bf40e7f2"],
];

export default function AIPlanner() {
  const [showAll, setShowAll] = useState(false);
  const { setPlannerPrompt, notify } = useAppUi();

  return (
    <>
      <PageHeading
        title="AI Trip Planner"
        description="Tell us what you love. We'll help plan your next trip."
      />
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-5">
        <PlannerWidget />
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Popular destinations</h2>
            <button
              onClick={() => setShowAll((current) => !current)}
              className="text-violet-700 text-sm font-semibold"
            >
              {showAll ? "Show fewer" : "See all"}
            </button>
          </div>
          <div className="space-y-3">
            {popularDestinations.slice(0, showAll ? undefined : 3).map(([city, country, image]) => (
              <div key={city} className="flex gap-3 items-center">
                <img
                  src={`https://images.unsplash.com/${image}?w=300`}
                  alt={city}
                  className="w-16 h-14 object-cover rounded-lg"
                />
                <div>
                  <p className="font-semibold text-sm">{city}</p>
                  <p className="text-xs text-gray-500">{country}</p>
                </div>
                <button
                  onClick={() => {
                    setPlannerPrompt(`Plan a trip to ${city}`);
                    notify(`${city} added to your trip-planning prompt.`);
                  }}
                  className="ml-auto text-violet-700 text-sm"
                >
                  Plan →
                </button>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-violet-50 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wide text-violet-700 font-semibold">
              Your personalized plan
            </p>
            <p className="font-bold mt-2">5-Day Bali Adventure</p>
            <p className="text-sm text-gray-500 mt-1">
              Explore beaches, temples, and local favorites.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

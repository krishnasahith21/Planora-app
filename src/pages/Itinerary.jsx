import { useState } from "react";
import { MapPin } from "lucide-react";
import { UpcomingTrip } from "../DashboardSections";
import usePersistentState from "../hooks/usePersistentState";
import PageHeading from "./PageHeading";
import PrimaryButton from "./PrimaryButton";
import { useAppUi } from "../ui/useAppUi";

const plans = [
  { id: "breakfast", time: "09:00", activity: "Breakfast by the beach", place: "Seminyak", day: 1 },
  { id: "temple", time: "11:30", activity: "Visit Uluwatu Temple", place: "Uluwatu", day: 1 },
  { id: "lunch", time: "14:00", activity: "Lunch and local market", place: "Jimbaran", day: 1 },
  { id: "sunset", time: "17:30", activity: "Sunset at the coast", place: "Uluwatu", day: 1 },
];

export default function Itinerary() {
  const [activities, setActivities] = usePersistentState(
    "planora-itinerary",
    plans,
  );
  const [selectedDay, setSelectedDay] = useState(1);
  const { openDialog, notify } = useAppUi();
  const visibleActivities = activities
    .filter((activity) => activity.day === selectedDay)
    .sort((first, second) => first.time.localeCompare(second.time));

  function addActivity() {
    openDialog({
      title: `Add activity to day ${selectedDay}`,
      fields: [
        { name: "time", label: "Time", type: "time" },
        { name: "activity", label: "Activity" },
        { name: "place", label: "Location" },
      ],
      submitLabel: "Add activity",
      onSubmit: (values) => {
        setActivities((current) => [
          ...current,
          { ...values, day: selectedDay, id: crypto.randomUUID() },
        ]);
        notify("Activity added to your itinerary.");
      },
    });
  }

  function changeDay() {
    setSelectedDay((current) => (current % 5) + 1);
  }

  function removeActivity(activity) {
    openDialog({
      title: "Remove itinerary activity?",
      description: activity.activity,
      fields: [],
      cancelLabel: "Keep",
      submitLabel: "Remove",
      onSubmit: () => {
        setActivities((current) =>
          current.filter((entry) => entry.id !== activity.id),
        );
        notify("Activity removed.");
      },
    });
  }

  return (
    <>
      <PageHeading
        title="Your Itinerary"
        description="Your upcoming trip, organized day by day."
        action={<PrimaryButton onClick={addActivity}>Add activity</PrimaryButton>}
      />
      <UpcomingTrip />
      <section className="bg-white rounded-2xl p-5 shadow-sm mt-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm text-violet-700 font-semibold">DAY {selectedDay} · DEC {19 + selectedDay}</p>
            <h2 className="text-xl font-bold mt-1">Explore South Bali</h2>
          </div>
          <button onClick={changeDay} className="text-violet-700 text-sm">
            Change day
          </button>
        </div>
        <div className="space-y-4">
          {visibleActivities.map((activity) => (
            <div key={activity.id} className="flex gap-4 items-start">
              <span className="text-xs font-semibold text-gray-500 w-20 pt-1">
                {activity.time}
              </span>
              <div className="border-l-2 border-violet-200 pl-4 pb-4 flex-1">
                <p className="font-semibold">{activity.activity}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin size={14} /> {activity.place}
                </p>
              </div>
              <button
                onClick={() => removeActivity(activity)}
                className="text-xs text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          {visibleActivities.length === 0 && (
            <p className="py-4 text-sm text-gray-500">
              Nothing planned for this day yet. Add an activity to get started.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

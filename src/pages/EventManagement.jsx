import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { EventManagement as EventCard } from "../DashboardSections";
import usePersistentState from "../hooks/usePersistentState";
import PageHeading from "./PageHeading";
import PrimaryButton from "./PrimaryButton";
import { useAppUi } from "../ui/useAppUi";

const initialEvents = [
  {
    id: "birthday",
    title: "Krishna sahith's Birthday Bash",
    date: "2026-12-20",
    time: "6:00 PM",
    venue: "The Grand Palace",
  },
];

const initialChecklist = [
  { id: "venue", task: "Confirm venue booking", done: true },
  { id: "invitations", task: "Send guest invitations", done: true },
  { id: "catering", task: "Finalize catering menu", done: false },
  { id: "decorations", task: "Arrange decorations", done: false },
];

const seats = Array.from(
  { length: 30 },
  (_, index) => `${String.fromCharCode(65 + Math.floor(index / 6))}${(index % 6) + 1}`,
);

export default function EventManagement() {
  const [events, setEvents] = usePersistentState("planora-events", initialEvents);
  const [checklist, setChecklist] = usePersistentState(
    "planora-event-checklist",
    initialChecklist,
  );
  const [seatBookings, setSeatBookings] = usePersistentState(
    "planora-seat-bookings",
    {},
  );
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [profile] = usePersistentState("planora-profile", {
    name: "K Krishna Sahith",
    role: "Traveler",
  });
  const { openDialog, notify } = useAppUi();

  function editEvent(event) {
    openDialog({
      title: event ? "Edit event" : "Create event",
      fields: [
        { name: "title", label: "Event name", value: event?.title },
        { name: "date", label: "Date", type: "date", value: event?.date || "2026-12-20" },
        { name: "time", label: "Time", value: event?.time || "6:00 PM" },
        { name: "venue", label: "Venue", value: event?.venue },
      ],
      submitLabel: event ? "Save event" : "Create event",
      onSubmit: (values) => {
        setEvents((current) =>
          event
            ? current.map((entry) =>
                entry.id === event.id ? { ...values, id: event.id } : entry,
              )
            : [{ ...values, id: crypto.randomUUID() }, ...current],
        );
        notify(event ? "Event updated." : "Event created.");
      },
    });
  }

  function addChecklistItem() {
    openDialog({
      title: "Add checklist item",
      fields: [{ name: "task", label: "Task" }],
      submitLabel: "Add task",
      onSubmit: ({ task }) => {
        setChecklist((current) => [
          ...current,
          { id: crypto.randomUUID(), task, done: false },
        ]);
        notify("Checklist item added.");
      },
    });
  }

  function toggleChecklistItem(id) {
    setChecklist((current) =>
      current.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }

  function handleSeatClick(event, seat) {
    const bookedBy = seatBookings[event.id]?.[seat];
    if (bookedBy) {
      const isOwnBooking = bookedBy === profile.name;
      openDialog({
        title: `Seat ${seat} is booked`,
        description: `Booked by ${bookedBy}.`,
        fields: [],
        cancelLabel: isOwnBooking ? "Keep booking" : "Close",
        submitLabel: isOwnBooking ? "Cancel booking" : "Close",
        onSubmit: isOwnBooking
          ? () => {
              setSeatBookings((current) => {
                const eventSeats = { ...current[event.id] };
                delete eventSeats[seat];
                return { ...current, [event.id]: eventSeats };
              });
              notify(`Seat ${seat} booking cancelled.`);
            }
          : undefined,
      });
      return;
    }

    const bookerName = profile.name?.trim();
    if (!bookerName) {
      notify("Set your name in your profile before booking a seat.");
      return;
    }

    setSeatBookings((current) => ({
      ...current,
      [event.id]: { ...current[event.id], [seat]: bookerName },
    }));
    notify(`Seat ${seat} booked for ${bookerName}.`);
  }

  return (
    <>
      <PageHeading
        title="Event Management"
        description="Plan your events, guests, and important details in one place."
        action={<PrimaryButton onClick={() => editEvent(null)}>Create event</PrimaryButton>}
      />
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-5">
        <div className="space-y-5">
          {events.map((event) => (
            <div key={event.id} className="space-y-4">
              <EventCard
                event={event}
                onManage={() => editEvent(event)}
                onSelect={() => setSelectedEventId(event.id)}
              />
              {selectedEventId === event.id && (
                <section className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-lg">Select your seats</h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Select an open seat to book it. Click a booked seat to see who booked it.
                      </p>
                    </div>
                    <div className="flex gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded bg-emerald-100" />
                        Available
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded bg-violet-600" />
                        Booked
                      </span>
                    </div>
                  </div>
                  <div className="mx-auto mb-4 max-w-sm rounded-lg bg-gray-100 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Stage
                  </div>
                  <div className="mx-auto grid max-w-sm grid-cols-6 gap-2">
                    {seats.map((seat) => {
                      const bookedBy = seatBookings[event.id]?.[seat];
                      return (
                        <button
                          key={seat}
                          type="button"
                          onClick={() => handleSeatClick(event, seat)}
                          aria-label={
                            bookedBy
                              ? `Seat ${seat}, booked by ${bookedBy}`
                              : `Seat ${seat}, available`
                          }
                          title={bookedBy ? `Booked by ${bookedBy}` : "Available"}
                          className={`rounded-lg py-2 text-sm font-semibold transition ${
                            bookedBy
                              ? "bg-violet-600 text-white hover:bg-violet-700"
                              : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          }`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          ))}
          {events.length === 0 && (
            <div className="rounded-2xl bg-white p-6 text-sm text-gray-500 shadow-sm">
              No events yet. Create your first event to get started.
            </div>
          )}
        </div>
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center gap-2 mb-4">
            <h2 className="font-bold text-lg">Event checklist</h2>
            <button onClick={addChecklistItem} className="text-sm text-violet-700">
              Add task
            </button>
          </div>
          {checklist.map((item) => (
            <button
              key={item.id}
              onClick={() => toggleChecklistItem(item.id)}
              className="w-full flex items-center gap-3 py-3 border-b last:border-0 text-left"
            >
              <CheckCircle2
                size={19}
                className={item.done ? "text-emerald-500" : "text-gray-300"}
              />
              <span className={`text-sm ${item.done ? "text-gray-400 line-through" : ""}`}>
                {item.task}
              </span>
            </button>
          ))}
        </section>
      </div>
    </>
  );
}

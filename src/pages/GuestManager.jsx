import { useState } from "react";
import PageHeading from "./PageHeading";
import PrimaryButton from "./PrimaryButton";
import usePersistentState from "../hooks/usePersistentState";
import { useAppUi } from "../ui/useAppUi";

const guests = [
  { name: "Aarav Sharma", email: "aarav@example.com", status: "Confirmed" },
  { name: "Diya Patel", email: "diya@example.com", status: "Confirmed" },
  { name: "Rohan Mehta", email: "rohan@example.com", status: "Pending" },
  { name: "Ananya Rao", email: "ananya@example.com", status: "Confirmed" },
];

export default function GuestManager() {
  const [guestList, setGuestList] = usePersistentState("planora-guests", guests);
  const [query, setQuery] = useState("");
  const { openDialog, notify } = useAppUi();
  const filteredGuests = guestList.filter((guest) =>
    `${guest.name} ${guest.email}`.toLowerCase().includes(query.toLowerCase()),
  );

  function editGuest(guest) {
    openDialog({
      title: guest ? "Edit guest" : "Add guest",
      fields: [
        { name: "name", label: "Name", value: guest?.name },
        { name: "email", label: "Email", type: "email", value: guest?.email },
        {
          name: "status",
          label: "RSVP status",
          type: "select",
          value: guest?.status || "Pending",
          options: [
            { value: "Pending", label: "Pending" },
            { value: "Confirmed", label: "Confirmed" },
          ],
        },
      ],
      submitLabel: guest ? "Save changes" : "Add guest",
      onSubmit: (values) => {
        setGuestList((current) =>
          guest
            ? current.map((entry) =>
                entry.email === guest.email ? values : entry,
              )
            : [{ ...values, id: crypto.randomUUID() }, ...current],
        );
        notify(guest ? "Guest updated." : "Guest added.");
      },
    });
  }

  function removeGuest(guest) {
    openDialog({
      title: `Remove ${guest.name}?`,
      description: "This guest will be removed from your saved guest list.",
      fields: [],
      cancelLabel: "Keep guest",
      submitLabel: "Remove guest",
      onSubmit: () => {
        setGuestList((current) =>
          current.filter((entry) => entry.email !== guest.email),
        );
        notify("Guest removed.");
      },
    });
  }

  return (
    <>
      <PageHeading
        title="Guest Manager"
        description="Manage invitations and track your event RSVPs."
        action={<PrimaryButton onClick={() => editGuest(null)}>Add guest</PrimaryButton>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          ["Total guests", guestList.length],
          ["Confirmed", guestList.filter((guest) => guest.status === "Confirmed").length],
          ["Awaiting reply", guestList.filter((guest) => guest.status !== "Confirmed").length],
        ].map(([label, value]) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>
      <section className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="font-bold text-lg mb-4">Guest list</h2>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guests..."
          className="mb-4 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
        <div className="space-y-3">
          {filteredGuests.map((guest) => (
            <div
              key={guest.email}
              className="flex flex-col sm:flex-row sm:items-center gap-2 border-b border-gray-100 pb-3 last:border-0"
            >
              <div className="bg-violet-100 text-violet-700 w-10 h-10 rounded-full flex items-center justify-center font-bold">
                {guest.name[0]}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{guest.name}</p>
                <p className="text-xs text-gray-500">{guest.email}</p>
              </div>
              <button
                onClick={() => editGuest(guest)}
                className={`text-xs rounded-full px-3 py-1 w-fit ${guest.status === "Confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}
              >
                {guest.status} · Edit
              </button>
              <button
                onClick={() => removeGuest(guest)}
                className="text-xs text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          {filteredGuests.length === 0 && (
            <p className="py-4 text-sm text-gray-500">No guests match your search.</p>
          )}
        </div>
      </section>
    </>
  );
}

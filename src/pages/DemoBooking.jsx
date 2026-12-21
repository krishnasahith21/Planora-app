import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  TicketCheck,
  Wallet,
} from "lucide-react";
import usePersistentState from "../hooks/usePersistentState";

const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    image: "photo-1537996194471-e657df975ab4",
    basePrice: 62500,
  },
  {
    name: "Paris",
    country: "France",
    image: "photo-1502602898657-3e917266f8880c",
    basePrice: 112000,
  },
  {
    name: "Dubai",
    country: "UAE",
    image: "photo-1512453979798-5ea266f8880c",
    basePrice: 76000,
  },
  {
    name: "Goa",
    country: "India",
    image: "photo-1512343879784-a960bf40e7f2",
    basePrice: 28000,
  },
  {
    name: "Singapore",
    country: "Singapore",
    image: "photo-1525625293386-3f8f99389edd",
    basePrice: 69000,
  },
];

const packages = [
  {
    id: "saver",
    name: "Saver",
    priceOffset: 0,
    description: "Return economy flight and 3-night stay",
  },
  {
    id: "comfort",
    name: "Comfort",
    priceOffset: 14500,
    description: "Return flight, 4-night stay, and breakfast",
  },
  {
    id: "flexible",
    name: "Flexible",
    priceOffset: 32000,
    description: "Flexible return flight, 5-night stay, breakfast, and transfers",
  },
];

function getDefaultTravelDate() {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getToday() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function BookingSummary({ destination, travelDate, option, guest }) {
  return (
    <dl className="space-y-3 rounded-xl bg-slate-50 p-4 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-gray-500">Destination</dt>
        <dd className="text-right font-semibold">{destination}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-gray-500">Travel date</dt>
        <dd className="text-right font-semibold">{formatDate(travelDate)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-gray-500">Option</dt>
        <dd className="text-right font-semibold">{option.name}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-gray-500">Passenger</dt>
        <dd className="text-right font-semibold">{guest.name}</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-slate-200 pt-3">
        <dt className="font-semibold">Demo total</dt>
        <dd className="text-right font-bold text-violet-700">
          {formatPrice(option.price)}
        </dd>
      </div>
    </dl>
  );
}

export default function DemoBooking() {
  const [bookings, setBookings] = usePersistentState("planora-demo-bookings", []);
  const [step, setStep] = useState(1);
  const [destinationName, setDestinationName] = useState("Bali");
  const [travelDate, setTravelDate] = useState(getDefaultTravelDate);
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "" });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [search, setSearch] = useState(null);
  const destination = destinations.find((place) => place.name === destinationName);
  const options = packages.map((option) => ({
    ...option,
    price: destination.basePrice + option.priceOffset,
  }));
  const selectedOption = options.find((option) => option.id === selectedOptionId);
  const featuredPrice = formatPrice(destination.basePrice);

  function startSearch(event) {
    event.preventDefault();
    setSelectedOptionId("");
    setSearch({ destination: destinationName, travelDate });
    setStep(2);
  }

  function confirmBooking() {
    const booking = {
      id: `PLN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      destination: `${destination.name}, ${destination.country}`,
      travelDate,
      option: selectedOption,
      guest,
      createdAt: new Date().toISOString(),
    };
    setBookings((current) => [booking, ...current]);
    setConfirmedBooking(booking);
    setStep(7);
  }

  function startOver() {
    setStep(1);
    setSelectedOptionId("");
    setGuest({ name: "", email: "", phone: "" });
    setConfirmedBooking(null);
  }

  return (
    <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-violet-900 to-violet-700 text-white shadow-sm">
        <div className="p-6 md:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <TicketCheck size={15} /> Highlighted Demo Booking
          </span>
          <h2 className="mt-4 text-2xl font-bold">Try a complete trip booking</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-violet-100">
            Compare sample travel options, add passenger details, and confirm a
            demo booking. No real reservations or payments are made.
          </p>
        </div>
        <div className="relative min-h-56">
          <img
            src={`https://images.unsplash.com/${destination.image}?w=900`}
            alt={`${destination.name} destination`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="flex items-center gap-1.5 text-sm text-violet-100">
              <MapPin size={15} />
              {destination.name}, {destination.country}
            </p>
            <h3 className="mt-1 text-2xl font-bold">{destination.name} Escape</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/90">
              <CalendarDays size={16} />
              {search ? formatDate(search.travelDate) : "Choose your travel date"}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
              <Wallet size={16} />
              Sample options from {featuredPrice} per traveler
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-6 text-sm text-violet-100 md:p-8">
          <ShieldCheck size={19} className="mt-0.5 shrink-0" />
          Demo only — sample prices are for illustration. Nothing is charged
          and no supplier booking is created.
        </div>
      </div>

      <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
              Step {step} of 8
            </p>
            <h2 className="mt-1 text-xl font-bold">
              {[
                "Search your trip",
                "Sample travel options",
                "Compare and select",
                "Passenger details",
                "Review booking",
                "Confirm demo booking",
                "Booking confirmed",
                "Added to My Trips",
              ][step - 1]}
            </h2>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-700">
            {step >= 7 ? <CheckCircle2 size={21} /> : <TicketCheck size={21} />}
          </span>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label="Demo booking progress"
          aria-valuemin={1}
          aria-valuemax={8}
          aria-valuenow={step}
        >
          <div
            className="h-full rounded-full bg-violet-600 transition-all"
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>

        <div className="mt-5">
          {step === 1 && (
            <form onSubmit={startSearch} className="space-y-4">
              <label className="block text-sm font-medium">
                Destination
                <select
                  value={destinationName}
                  onChange={(event) => setDestinationName(event.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-violet-500"
                >
                  {destinations.map((place) => (
                    <option key={place.name} value={place.name}>
                      {place.name}, {place.country}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium">
                Travel date
                <input
                  type="date"
                  required
                  min={getToday()}
                  value={travelDate}
                  onChange={(event) => setTravelDate(event.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-violet-500"
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-800"
              >
                Search sample trips <ArrowRight size={17} />
              </button>
            </form>
          )}

          {step === 2 && (
            <div>
              <p className="text-sm text-gray-500">
                Sample options for {search.destination} on {formatDate(search.travelDate)}.
              </p>
              <div className="mt-4 space-y-3">
                {options.map((option) => (
                  <div
                    key={option.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <p className="font-semibold">{option.name}</p>
                      <p className="mt-1 text-sm text-gray-500">{option.description}</p>
                    </div>
                    <p className="shrink-0 font-bold text-violet-700">
                      {formatPrice(option.price)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
                >
                  Compare prices <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="text-sm text-gray-500">
                Select one sample option. Prices are per traveler.
              </p>
              <div className="mt-4 space-y-3">
                {options.map((option) => (
                  <label
                    key={option.id}
                    className={`block cursor-pointer rounded-xl border p-4 transition ${
                      selectedOptionId === option.id
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-300"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="travel-option"
                        value={option.id}
                        checked={selectedOptionId === option.id}
                        onChange={() => setSelectedOptionId(option.id)}
                        className="mt-1 accent-violet-700"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap justify-between gap-2">
                          <span className="font-semibold">{option.name}</span>
                          <span className="font-bold text-violet-700">
                            {formatPrice(option.price)}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm text-gray-500">
                          {option.description}
                        </span>
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-5 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="button"
                  disabled={!selectedOption}
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Select option <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setStep(5);
              }}
              className="space-y-4"
            >
              <p className="text-sm text-gray-500">
                Enter the primary passenger or guest details.
              </p>
              <label className="block text-sm font-medium">
                Full name
                <input
                  required
                  autoComplete="name"
                  value={guest.name}
                  onChange={(event) =>
                    setGuest((current) => ({ ...current, name: event.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-violet-500"
                />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={guest.email}
                  onChange={(event) =>
                    setGuest((current) => ({ ...current, email: event.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-violet-500"
                />
              </label>
              <label className="block text-sm font-medium">
                Phone number
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  value={guest.phone}
                  onChange={(event) =>
                    setGuest((current) => ({ ...current, phone: event.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-violet-500"
                />
              </label>
              <div className="flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
                >
                  Review booking <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {step === 5 && (
            <div>
              <p className="mb-4 text-sm text-gray-500">
                Check your details before continuing.
              </p>
              <BookingSummary
                destination={`${destination.name}, ${destination.country}`}
                travelDate={travelDate}
                option={selectedOption}
                guest={guest}
              />
              <div className="mt-5 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold"
                >
                  <ArrowLeft size={16} /> Edit details
                </button>
                <button
                  type="button"
                  onClick={() => setStep(6)}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                This is a demo only. No payment will be collected and no travel
                supplier will be contacted.
              </div>
              <BookingSummary
                destination={`${destination.name}, ${destination.country}`}
                travelDate={travelDate}
                option={selectedOption}
                guest={guest}
              />
              <div className="mt-5 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="button"
                  onClick={confirmBooking}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
                >
                  Confirm demo booking <CheckCircle2 size={17} />
                </button>
              </div>
            </div>
          )}

          {step === 7 && confirmedBooking && (
            <div className="rounded-2xl bg-emerald-50 p-5 text-center">
              <CheckCircle2 className="mx-auto text-emerald-600" size={38} />
              <h3 className="mt-3 text-lg font-bold text-emerald-900">
                Demo booking confirmed
              </h3>
              <p className="mt-1 text-sm text-emerald-800">
                Your confirmation is ready. This is not a real reservation.
              </p>
              <p className="mt-4 rounded-lg bg-white px-3 py-2 font-mono font-bold text-gray-800">
                {confirmedBooking.id}
              </p>
              <button
                type="button"
                onClick={() => setStep(8)}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
              >
                View My Trips <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 8 && confirmedBooking && (
            <div className="rounded-2xl bg-violet-50 p-5">
              <p className="flex items-center gap-2 font-bold text-violet-900">
                <CheckCircle2 size={20} /> Added to My Trips
              </p>
              <p className="mt-2 text-sm text-violet-800">
                {confirmedBooking.destination} · {formatDate(confirmedBooking.travelDate)}
              </p>
              <p className="mt-1 text-sm text-violet-800">
                Booking ID: <span className="font-mono font-bold">{confirmedBooking.id}</span>
              </p>
              <button
                type="button"
                onClick={startOver}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-sm font-semibold text-violet-700 hover:bg-violet-100"
              >
                Book another trip <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">My Trips</h2>
            <p className="mt-1 text-sm text-gray-500">
              Confirmed demo bookings are saved on this device.
            </p>
          </div>
          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700">
            {bookings.length} {bookings.length === 1 ? "trip" : "trips"}
          </span>
        </div>
        {bookings.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{booking.destination}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                      <CalendarDays size={15} /> {formatDate(booking.travelDate)}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Demo confirmed
                  </span>
                </div>
                <p className="mt-3 text-sm text-gray-600">
                  {booking.option.name} · {formatPrice(booking.option.price)}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Booking ID: {booking.id} · {booking.guest.name}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-gray-500">
            No trips yet. Complete a demo booking and it will appear here.
          </p>
        )}
      </section>
    </section>
  );
}

import { useState } from "react";
import {
  Bot,
  CalendarDays,
  CloudSun,
  Download,
  FileText,
  Heart,
  MapPin,
  MessageCircle,
  Plane,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import usePersistentState from "./hooks/usePersistentState";
import { useAppUi } from "./ui/useAppUi";

const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
  },
  {
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
  },
  {
    name: "Dubai",
    country: "UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400",
  },
  {
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400",
  },
];

export function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={28} />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-[#171a35]">{value}</h2>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

export function Hero() {
  const [query, setQuery] = useState("");
  const [profile] = usePersistentState("planora-profile", {
    name: "K Krishna Sahith",
    role: "Traveler",
  });
  const {
    navigateTo,
    setPlannerPrompt,
    setCatalogSearch,
    notify,
  } = useAppUi();

  function searchTrips(value = query) {
    const searchTerm = value.trim();
    if (!searchTerm) {
      notify("Enter a destination, hotel, or event to search.");
      return;
    }

    const normalized = searchTerm.toLowerCase();
    const targetPage = normalized.includes("hotel") || normalized.includes("stay")
      ? "Hotels"
      : normalized.includes("venue") || normalized.includes("hall")
        ? "Venues"
        : ["vendor", "catering", "photograph", "decoration", "music"].some(
              (term) => normalized.includes(term),
            )
          ? "Vendors"
          : ["event", "party", "birthday", "wedding"].some((term) =>
                normalized.includes(term),
              )
            ? "Event Management"
            : "AI Planner";

    if (targetPage === "AI Planner") {
      setPlannerPrompt(`Plan a trip to ${searchTerm}`);
    } else {
      const removableTerms = {
        Hotels: /\b(hotels?|stays?|in|near|find|search)\b/gi,
        Venues: /\b(venues?|halls?|in|near|find|search)\b/gi,
        Vendors: /\b(vendors?|services?|in|near|find|search)\b/gi,
        "Event Management": /\b(events?|parties|party|in|near|find|search)\b/gi,
      };
      setCatalogSearch({
        category: targetPage,
        term: searchTerm.replace(removableTerms[targetPage], "").trim(),
      });
    }
    navigateTo(targetPage);
  }

  return (
    <div
      className="rounded-3xl p-8 md:p-10 text-white bg-cover bg-center min-h-[290px] flex flex-col justify-center"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(20,25,55,.75), rgba(20,25,55,.08)), url(https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1600)",
      }}
    >
      <h1 className="text-4xl font-bold">Hello, {profile.name}! 👋</h1>
      <p className="mt-3 text-lg">
        Let's plan your next amazing trip or event!
      </p>
      <div className="mt-6 bg-white rounded-full flex items-center p-2 max-w-xl">
        <Search className="text-gray-500 ml-3" size={20} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") searchTrips();
          }}
          className="flex-1 px-3 py-2 outline-none text-gray-700 bg-transparent min-w-0"
          placeholder="Search for destinations, hotels, or events..."
        />
        <button
          type="button"
          onClick={() => searchTrips()}
          aria-label="Search trips"
          className="bg-violet-600 hover:bg-violet-700 text-white p-3 rounded-full"
        >
          <Search size={20} />
        </button>
      </div>
      <div className="flex gap-3 mt-4 flex-wrap">
        {["Bali", "Paris", "Dubai", "Goa", "Singapore"].map((place) => (
          <button
            key={place}
            onClick={() => searchTrips(place)}
            className="bg-white/90 text-gray-800 px-4 py-2 rounded-full text-sm hover:bg-violet-200"
          >
            {place}
          </button>
        ))}
      </div>
    </div>
  );
}

export function UpcomingTrip() {
  const { navigateTo, openDialog } = useAppUi();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Your Upcoming Trip</h2>
        <button
          onClick={() => navigateTo("Itinerary")}
          className="text-violet-700 font-semibold text-sm"
        >
          View All →
        </button>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <img
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
          className="w-full md:w-48 h-40 rounded-xl object-cover"
          alt="Bali"
        />
        <div className="flex-1">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Plane size={20} className="text-violet-600" />
            Bali Adventure
          </h3>
          <p className="text-sm text-gray-500 mt-3 flex gap-2">
            <CalendarDays size={17} />
            Dec 20 – Dec 25, 2026
          </p>
          <p className="text-sm text-gray-500 mt-2 flex gap-2">
            <MapPin size={17} />
            Bali, Indonesia
          </p>
          <div className="flex items-center justify-between mt-5">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((n) => (
                <img
                  key={n}
                  src={`https://i.pravatar.cc/40?img=${n + 10}`}
                  className="w-8 h-8 rounded-full border-2 border-white"
                  alt="Traveler"
                />
              ))}
              <span className="bg-violet-100 text-violet-700 rounded-full w-8 h-8 flex items-center justify-center text-xs">
                +3
              </span>
            </div>
            <button
              onClick={() =>
                openDialog({
                  title: "Bali Adventure",
                  description:
                    "Dec 20–25, 2026 · Bali, Indonesia · 6 travelers",
                  fields: [],
                  submitLabel: "Open itinerary",
                  onSubmit: () => navigateTo("Itinerary"),
                })
              }
              className="bg-violet-700 text-white px-4 py-2 rounded-xl text-sm"
            >
              View Plan →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BudgetOverview({ spent = 32500, totalBudget = 48500 }) {
  const { navigateTo } = useAppUi();
  const remaining = Math.max(totalBudget - spent, 0);
  const usedPercent = Math.min(Math.round((spent / totalBudget) * 100), 100);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-xl font-bold mb-5">Budget Overview</h2>
      <div className="flex items-center gap-5 flex-wrap">
        <div
          className="w-36 h-36 rounded-full flex items-center justify-center"
          style={{
            background: `conic-gradient(#7546e8 0% ${usedPercent}%, #e5e7eb ${usedPercent}% 100%)`,
          }}
        >
          <div className="w-24 h-24 rounded-full bg-white flex flex-col items-center justify-center">
            <h2 className="text-3xl font-bold">{usedPercent}%</h2>
            <p className="text-sm">Used</p>
          </div>
        </div>
        <div className="space-y-4 text-sm">
          <div>
            <p className="text-violet-600">● Spent</p>
            <h3 className="font-bold text-lg">₹{spent.toLocaleString("en-IN")}</h3>
          </div>
          <div>
            <p className="text-emerald-500">● Remaining</p>
            <h3 className="font-bold text-lg">₹{remaining.toLocaleString("en-IN")}</h3>
          </div>
        </div>
      </div>
      <button
        onClick={() => navigateTo("Budget Tracker")}
        className="bg-violet-700 text-white px-4 py-2 rounded-xl text-sm mt-4 w-full"
      >
        Track Budget →
      </button>
    </div>
  );
}

export function DestinationSection() {
  const [favorites, setFavorites] = usePersistentState("planora-favorites", []);
  const { navigateTo, notify, setPlannerPrompt } = useAppUi();

  function planDestination(name) {
    setPlannerPrompt(`Plan a trip to ${name}`);
    navigateTo("AI Planner");
  }

  function toggleFavorite(name) {
    const alreadyFavorite = favorites.includes(name);
    setFavorites((current) =>
      alreadyFavorite
        ? current.filter((favorite) => favorite !== name)
        : [...current, name],
    );
    notify(alreadyFavorite ? `${name} removed from favorites.` : `${name} saved to favorites.`);
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex justify-between mb-4">
        <h2 className="font-bold text-lg">Explore Destinations</h2>
        <button
          onClick={() => navigateTo("AI Planner")}
          className="text-violet-700 text-sm font-semibold"
        >
          View All →
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {destinations.map((place) => (
          <div key={place.name} className="relative h-48 rounded-xl overflow-hidden group">
            <button
              type="button"
              onClick={() => planDestination(place.name)}
              aria-label={`Plan a trip to ${place.name}`}
              className="absolute inset-0 w-full text-left"
            >
              <img
                src={place.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <h3 className="font-bold">{place.name}</h3>
                <p className="text-xs">{place.country}</p>
              </div>
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                toggleFavorite(place.name);
              }}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/30 p-2 text-white"
              aria-label={`${favorites.includes(place.name) ? "Remove" : "Add"} ${place.name} ${favorites.includes(place.name) ? "from" : "to"} favorites`}
            >
              <Heart
                size={18}
                fill={favorites.includes(place.name) ? "currentColor" : "none"}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const defaultEvent = {
  title: "Krishna sahith's Birthday Bash",
  date: "2026-12-20",
  time: "6:00 PM",
  venue: "The Grand Palace",
};

export function EventManagement({ event = defaultEvent, onSelect }) {
  const { navigateTo } = useAppUi();
  const formattedDate = new Date(`${event.date}T12:00:00`).toLocaleDateString(
    "en-IN",
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">Event Management</h2>
        <button
          onClick={() => navigateTo("Event Management")}
          className="text-violet-700 text-sm"
        >
          View All →
        </button>
      </div>
      <button
        type="button"
        onClick={onSelect || (() => navigateTo("Event Management"))}
        className="w-full text-left"
        aria-label={`Select seats for ${event.title}`}
      >
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800"
          className="w-full h-36 rounded-xl object-cover"
          alt="Birthday event"
        />
        <h3 className="font-bold mt-3">{event.title}</h3>
      </button>
      <p className="text-sm text-gray-500 mt-2 flex gap-2">
        <CalendarDays size={16} />
        {formattedDate} • {event.time}
      </p>
      <p className="text-sm text-gray-500 mt-2 flex gap-2">
        <MapPin size={16} />
        {event.venue}
      </p>
      <button
        type="button"
        onClick={onSelect || (() => navigateTo("Event Management"))}
        className="bg-violet-700 text-white px-4 py-2 rounded-xl text-sm mt-4 w-full"
      >
        Reserve Your Seats →
      </button>
    </div>
  );
}

export function MapSection() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h2 className="font-bold text-lg mb-4">Trip Planner Map</h2>
      <div
        className="h-48 rounded-xl bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000)",
        }}
      >
        <div className="absolute inset-0 bg-blue-200/20" />
        <MapPin className="absolute top-8 left-16 text-violet-700 fill-violet-300" size={32} />
        <MapPin className="absolute top-16 left-1/2 text-violet-700 fill-violet-300" size={32} />
        <MapPin className="absolute bottom-10 right-12 text-violet-700 fill-violet-300" size={32} />
        <div className="absolute bottom-3 right-3 bg-white rounded-xl p-2 flex items-center gap-2 shadow">
          <img
            src={destinations[0].image}
            className="w-12 h-10 rounded-lg object-cover"
            alt="Bali"
          />
          <span className="font-bold text-sm">Bali</span>
        </div>
      </div>
    </div>
  );
}

export function Weather({
  city = "Bali, Indonesia",
  temperature = "28°C",
  condition = "Partly Cloudy",
  forecast = [
    ["Mon", "☀️", "29°C"],
    ["Tue", "🌤️", "30°C"],
    ["Wed", "☀️", "29°C"],
  ],
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="font-bold text-lg mb-4">Weather Update</h2>
      <div className="flex items-center gap-4">
        <CloudSun size={60} className="text-orange-400" />
        <div>
          <h1 className="text-4xl font-bold">{temperature}</h1>
          <p className="text-sm text-gray-500">{condition}</p>
          <p className="text-xs text-gray-400">{city}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5 text-center text-sm">
        {forecast.map((day) => (
          <div key={day[0]}>
            <p className="font-semibold">{day[0]}</p>
            <p className="text-2xl mt-2">{day[1]}</p>
            <p className="text-gray-500">{day[2]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

async function createPresentation() {
  const { default: PptxGenJS } = await import("pptxgenjs");
  const presentation = new PptxGenJS();
  presentation.layout = "LAYOUT_WIDE";

  const slides = [
    ["TripMind overview", "Plan, explore, and enjoy your next trip."],
    ["Upcoming trip", "Bali Adventure · Dec 20–25, 2026"],
    ["Budget", "₹32,500 spent · ₹16,000 remaining"],
  ];

  slides.forEach(([title, description], index) => {
    const slide = presentation.addSlide();
    slide.background = { color: "F1F0FC" };
    slide.addText(`TRIPMIND · ${index + 1}`, {
      x: 0.8,
      y: 0.7,
      w: 11,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: "7546E8",
    });
    slide.addText(title, {
      x: 0.8,
      y: 1.6,
      w: 11,
      h: 0.9,
      fontSize: 34,
      bold: true,
      color: "171A35",
    });
    slide.addText(description, {
      x: 0.8,
      y: 2.8,
      w: 11,
      h: 1.2,
      fontSize: 22,
      color: "4B5563",
    });
  });

  await presentation.writeFile({ fileName: "tripmind-presentation.pptx" });
}

export function QuickActions() {
  const { navigateTo, openDialog, notify } = useAppUi();
  const actions = [
    { name: "Download PDF", icon: Download, color: "text-red-500" },
    { name: "Create PPT", icon: FileText, color: "text-orange-500" },
    { name: "View Report", icon: FileText, color: "text-blue-500" },
    { name: "Open Chat", icon: MessageCircle, color: "text-emerald-500" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="font-bold text-lg mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          function handleAction() {
            if (action.name === "Download PDF") {
              window.print();
              notify("Use your browser's print dialog to save this page as a PDF.");
              return;
            }

            if (action.name === "Create PPT") {
              createPresentation()
                .then(() => notify("PowerPoint presentation downloaded."))
                .catch((error) => {
                  console.error(
                    "Could not export the PowerPoint presentation.",
                    error,
                  );
                  notify("PowerPoint export failed. Please try again.");
                });
              return;
            }

            if (action.name === "View Report") {
              openDialog({
                title: "Trip report",
                description:
                  "12 total trips · 28 upcoming events · ₹32,500 spent from your ₹48,500 budget.",
                fields: [],
                submitLabel: "Done",
              });
              return;
            }

            navigateTo("AI Planner");
          }

          return (
            <button
              key={action.name}
              onClick={handleAction}
              className="border border-gray-100 rounded-xl p-4 hover:bg-violet-50 transition"
            >
              <Icon size={28} className={`${action.color} mx-auto`} />
              <p className="text-xs font-semibold mt-3">{action.name}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AIPlanner() {
  const { plannerPrompt, setPlannerPrompt, notify } = useAppUi();
  const [promptDraft, setPromptDraft] = useState({
    source: plannerPrompt,
    value: plannerPrompt,
  });
  const [messages, setMessages] = usePersistentState("planora-planner-messages", []);
  const prompt =
    promptDraft.source === plannerPrompt ? promptDraft.value : plannerPrompt;
  const latestMessage = messages[messages.length - 1];

  function submitPrompt(value = prompt) {
    const question = value.trim();
    if (!question) {
      notify("Tell the planner where you want to go first.");
      return;
    }

    const answer = `Draft trip idea for "${question}": choose your travel dates, shortlist a stay, and reserve time for one local experience each day. Adjust the plan to fit your pace and budget.`;
    setMessages((current) => [...current, { question, answer }]);
    setPromptDraft({ source: plannerPrompt, value: "" });
    setPlannerPrompt("");
    notify("Your trip draft is ready.");
  }

  return (
    <div className="bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-200 rounded-3xl p-5 shadow-sm flex flex-col">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-xl text-indigo-950">AI Trip Planner</h2>
        <Sparkles className="text-violet-600" />
      </div>
      <div className="flex flex-col items-center mt-5">
        <Bot size={100} className="text-indigo-600" />
        <div className="bg-white rounded-2xl p-4 mt-3 text-sm shadow-sm">
          {latestMessage ? (
            <>
              <p className="font-semibold">{latestMessage.question}</p>
              <p className="text-gray-500 mt-2">{latestMessage.answer}</p>
            </>
          ) : (
            <>
              <p className="font-semibold">Where do you want to go?</p>
              <p className="text-gray-500 mt-1">
                I'll help you draft a trip plan.
              </p>
            </>
          )}
        </div>
      </div>
      <div className="space-y-3 mt-6">
        {[
          "🌴 Plan a 5-day Bali trip",
          "❤️ Suggest romantic getaways",
          "🧳 Plan a budget trip to Europe",
        ].map((item) => (
          <button
            key={item}
            onClick={() => submitPrompt(item)}
            className="bg-white rounded-full p-3 text-sm w-full text-left hover:bg-violet-200 transition"
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-auto pt-8">
        <form
          className="flex bg-white rounded-full p-2 shadow-sm"
          onSubmit={(event) => {
            event.preventDefault();
            submitPrompt();
          }}
        >
          <input
            value={prompt}
            onChange={(event) =>
              setPromptDraft({
                source: plannerPrompt,
                value: event.target.value,
              })
            }
            className="flex-1 outline-none px-3 text-sm min-w-0"
            placeholder="Ask anything..."
          />
          <button
            type="submit"
            aria-label="Send trip request"
            className="bg-violet-700 text-white rounded-full p-3"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

export function AIAd() {
  const { navigateTo } = useAppUi();

  return (
    <div className="bg-gradient-to-r from-indigo-900 via-violet-800 to-purple-700 text-white rounded-2xl p-6 flex flex-col justify-center min-h-44">
      <h2 className="text-xl font-bold">Let TripMind plan smarter...</h2>
      <h2 className="text-xl font-bold">with AI! ✨</h2>
      <button
        onClick={() => navigateTo("AI Planner")}
        className="bg-white text-violet-700 rounded-full px-5 py-3 mt-5 font-semibold text-sm w-fit"
      >
        Try AI Planner →
      </button>
    </div>
  );
}

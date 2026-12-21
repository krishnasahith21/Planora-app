import {
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  ChevronDown,
  CloudSun,
  Crown,
  Hotel,
  LayoutDashboard,
  MapPin,
  Settings,
  Sparkles,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import usePersistentState from "./hooks/usePersistentState";
import { useAppUi } from "./ui/useAppUi";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "AI Planner", icon: Sparkles },
  { name: "Venues", icon: MapPin },
  { name: "Hotels", icon: Hotel },
  { name: "Vendors", icon: BriefcaseBusiness },
  { name: "Guest Manager", icon: Users },
  { name: "Budget Tracker", icon: Wallet },
  { name: "Itinerary", icon: CalendarDays },
  { name: "Event Management", icon: ClipboardList },
  { name: "Weather", icon: CloudSun },
  { name: "Admin Panel", icon: Settings },
];

export default function Aside({ activePage, onNavigate, fixed = false }) {
  const [profile, setProfile] = usePersistentState("planora-profile", {
    name: "K Krishna Sahith",
    role: "Traveler",
  });
  const { openDialog, notify } = useAppUi();

  return (
    <aside
      className={`w-60 ${
        fixed
          ? "fixed inset-y-0 left-0 z-30 h-screen overflow-hidden"
          : "min-h-screen"
      } sidebar-shell bg-[#11152f] text-white p-3 flex flex-col`}
    >
      <div className="sidebar-brand mb-3">
        <div className="sidebar-logo text-3xl text-violet-400 mb-1">✈</div>
        <h1 className="text-xl font-bold">TripMind</h1>
        <p className="text-xs text-gray-400 mt-1">Plan • Explore • Enjoy</p>
      </div>

      <nav className="sidebar-nav space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`sidebar-link w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition ${
                isActive
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600"
                  : "hover:bg-white/10 text-gray-300"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={20} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-premium mt-auto bg-gradient-to-br from-indigo-900 to-violet-800 rounded-2xl p-3 text-center">
        <Crown className="sidebar-crown mx-auto text-yellow-300 mb-1" size={24} />
        <h3 className="sidebar-premium-title font-bold">Go Premium</h3>
        <p className="sidebar-premium-description text-xs text-gray-300 mt-1">
          Unlock more features with TripMind Pro
        </p>
        <button
          className="sidebar-premium-button bg-violet-500 hover:bg-violet-400 rounded-xl w-full py-1.5 mt-2 text-sm"
          onClick={() =>
            openDialog({
              title: "TripMind Premium",
              description:
                "Premium checkout is not connected yet. No payment will be taken.",
              fields: [],
              submitLabel: "Got it",
              onSubmit: () => notify("Premium plans are not available yet."),
            })
          }
        >
          Upgrade →
        </button>
      </div>

      <button
        className="sidebar-profile flex items-center gap-3 mt-3 text-left"
        onClick={() =>
          openDialog({
            title: "Edit profile",
            fields: [
              { name: "name", label: "Name", value: profile.name },
              { name: "role", label: "Profile label", value: profile.role },
            ],
            submitLabel: "Save profile",
            onSubmit: (values) => {
              setProfile(values);
              notify("Profile saved.");
            },
          })
        }
      >
        <span className="sidebar-avatar w-9 h-9 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center">
          <UserRound size={18} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-semibold">{profile.name}</span>
          <span className="block text-xs text-gray-400">{profile.role}</span>
        </span>
        <ChevronDown size={16} className="ml-auto" />
      </button>
    </aside>
  );
}

import AIPlanner from "./AIPlanner";
import AdminPanel from "./AdminPanel";
import BudgetTracker from "./BudgetTracker";
import Dashboard from "./Dashboard";
import EventManagement from "./EventManagement";
import GuestManager from "./GuestManager";
import Hotels from "./Hotels";
import Itinerary from "./Itinerary";
import Vendors from "./Vendors";
import Venues from "./Venues";
import Weather from "./Weather";

const pages = {
  Dashboard,
  "AI Planner": AIPlanner,
  Venues,
  Hotels,
  Vendors,
  "Guest Manager": GuestManager,
  "Budget Tracker": BudgetTracker,
  Itinerary,
  "Event Management": EventManagement,
  Weather,
  "Admin Panel": AdminPanel,
};

export default pages;

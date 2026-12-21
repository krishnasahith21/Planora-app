import {
  BriefcaseBusiness,
  CalendarDays,
  Star,
  Wallet,
} from "lucide-react";
import {
  AIAd,
  AIPlanner,
  BudgetOverview,
  DestinationSection,
  EventManagement,
  Hero,
  MapSection,
  QuickActions,
  StatCard,
  UpcomingTrip,
  Weather,
} from "../DashboardSections";
import DemoBooking from "./DemoBooking";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-5">
      <div className="min-w-0 space-y-5">
        <Hero />
        <DemoBooking />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon={BriefcaseBusiness}
            value="12"
            label="Total Trips"
            color="bg-blue-100 text-blue-600"
          />
          <StatCard
            icon={CalendarDays}
            value="28"
            label="Upcoming Events"
            color="bg-red-100 text-red-500"
          />
          <StatCard
            icon={Wallet}
            value="₹48,500"
            label="Total Budget"
            color="bg-emerald-100 text-emerald-600"
          />
          <StatCard
            icon={Star}
            value="4.8"
            label="User Rating"
            color="bg-orange-100 text-orange-500"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <UpcomingTrip />
          <BudgetOverview />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <DestinationSection />
          <EventManagement />
          <MapSection />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <Weather />
          <QuickActions />
        </div>
      </div>

      <div className="space-y-5">
        <AIPlanner />
        <AIAd />
      </div>
    </div>
  );
}

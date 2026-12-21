import { useState } from "react";
import { Bell, Menu, Sun, X } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import Aside from "./Aside";
import { pageForPath } from "./pageRoutes";
import { useAppUi } from "./ui/useAppUi";
import usePersistentState from "./hooks/usePersistentState";

export default function AppLayout({ darkMode, toggleDarkMode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = usePersistentState(
    "planora-unread-notifications",
    2,
  );
  const activePage = pageForPath(useLocation().pathname);
  const { openDialog, notify, navigateTo } = useAppUi();

  function handleNavigate(page) {
    navigateTo(page);
    setMobileNavOpen(false);
  }

  return (
    <div
      className={`min-h-screen flex ${
        darkMode
          ? "app-dark bg-slate-950 text-slate-100"
          : "bg-[#f1f0fc] text-[#171a35]"
      }`}
    >
      <div className="hidden lg:block lg:w-60 lg:shrink-0 print:hidden">
        <Aside activePage={activePage} onNavigate={handleNavigate} fixed />
      </div>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/50"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative w-64 h-full">
            <button
              className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white"
              aria-label="Close menu"
              onClick={() => setMobileNavOpen(false)}
            >
              <X size={20} />
            </button>
            <Aside activePage={activePage} onNavigate={handleNavigate} />
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0 p-4 md:p-6">
        <div className="print:hidden flex items-center justify-between mb-5">
          <button
            className="lg:hidden p-2"
            aria-label="Open navigation"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu />
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <button
              className="bg-white p-3 rounded-full relative"
              aria-label="Notifications"
              onClick={() =>
                openDialog({
                  title: "Notifications",
                  description: "You have two new updates.",
                  fields: [],
                  submitLabel: "Mark as read",
                  onSubmit: () => {
                    setUnreadNotifications(0);
                    notify("Notifications marked as read.");
                  },
                })
              }
            >
              <Bell size={20} />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>
            <button
              className="bg-white p-3 rounded-full"
              aria-label="Toggle theme"
              onClick={toggleDarkMode}
            >
              <Sun size={20} />
            </button>
            <button
              className="bg-violet-700 text-white rounded-full px-5 py-3 text-sm font-semibold"
              onClick={() => handleNavigate("AI Planner")}
            >
              Plan with AI ✨
            </button>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

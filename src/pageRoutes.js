import pages from "./pages";

const pathsByPage = {
  Dashboard: "/",
  "AI Planner": "/ai-planner",
  Venues: "/venues",
  Hotels: "/hotels",
  Vendors: "/vendors",
  "Guest Manager": "/guest-manager",
  "Budget Tracker": "/budget-tracker",
  Itinerary: "/itinerary",
  "Event Management": "/event-management",
  Weather: "/weather",
  "Admin Panel": "/admin-panel",
};

export const pageRoutes = Object.entries(pathsByPage).map(([name, path]) => ({
  name,
  path,
  Page: pages[name],
}));

export function pathForPage(pageName) {
  const route = pageRoutes.find((item) => item.name === pageName);
  return route ? route.path : "/";
}

export function pageForPath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const route = pageRoutes.find((item) => item.path === normalizedPath);
  return route ? route.name : "Dashboard";
}

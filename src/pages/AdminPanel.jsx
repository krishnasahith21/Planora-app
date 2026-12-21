import { Clock3, Plane, Users, Wallet } from "lucide-react";
import PageHeading from "./PageHeading";
import downloadFile from "../utils/downloadFile";
import { useAppUi } from "../ui/useAppUi";

const stats = [
  ["Total users", "12,580", Users],
  ["Total trips", "8,230", Plane],
  ["Total budget", "₹12.5L", Wallet],
];

const activity = [
  ["New user registered", "2 min ago"],
  ["Trip planned: Bali", "5 min ago"],
  ["Budget updated", "10 min ago"],
];

export default function AdminPanel() {
  const { notify } = useAppUi();

  function exportReport() {
    const rows = [["Activity", "Time"], ...activity];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    downloadFile("planora-admin-report.csv", csv, "text/csv");
    notify("Admin report downloaded.");
  }

  return (
    <>
      <PageHeading
        title="Admin Dashboard"
        description="Overview of users, trips, and platform activity."
        action={
          <button
            onClick={exportReport}
            className="rounded-xl bg-violet-700 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Download report
          </button>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="bg-violet-100 text-violet-700 rounded-xl p-3">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-xl font-bold">{value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <section className="bg-white rounded-2xl p-5 shadow-sm mt-5">
        <h2 className="font-bold text-lg mb-4">Recent activity</h2>
        {activity.map(([label, time]) => (
          <div key={label} className="flex items-center gap-3 py-3 border-b last:border-0">
            <Clock3 size={18} className="text-violet-600" />
            <span className="flex-1 text-sm">{label}</span>
            <span className="text-xs text-gray-500">{time}</span>
          </div>
        ))}
      </section>
    </>
  );
}

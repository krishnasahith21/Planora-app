import { Plus } from "lucide-react";

export default function PrimaryButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 bg-violet-700 text-white rounded-xl px-4 py-3 text-sm font-semibold hover:bg-violet-800"
    >
      <Plus size={17} />
      {children}
    </button>
  );
}

import { ActionItem } from "@/lib/types";

export default function ProgressBar({ items }: { items: ActionItem[] }) {
  const total = items.length;
  if (total === 0) return null;
  const completed = items.filter((i) => i.status === "completed").length;
  const pct = Math.round((completed / total) * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
        {completed}/{total} ({pct}%)
      </span>
    </div>
  );
}

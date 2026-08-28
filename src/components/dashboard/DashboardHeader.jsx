import { Calendar, RotateCcw, ChevronUp } from "lucide-react";
import clapIcon from "@/assets/icons/Clap-Icon.svg";

export default function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface px-3 py-4">
      <p className="flex items-center gap-2  text-text-secondary">
        <img src={clapIcon} alt="Waving hand" className="h-6 w-6" />
        <span className="font-bold text-brand-navy text-lg">
          Hi Mike Witzel,
        </span>
        here&apos;s what&apos;s happening with your store today.
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-text-primary hover:bg-app-bg"
        >
          <Calendar className="h-4 w-4 text-text-muted" />
          01 Jan 2024 - 07 Jan 2024
        </button>

        <button
          type="button"
          aria-label="Reset date range"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary hover:bg-app-bg"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Collapse"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary hover:bg-app-bg"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

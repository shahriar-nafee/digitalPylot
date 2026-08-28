import { cn } from "@/lib/utils";

export function Panel({ className, children }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-subtle bg-surface divide-y",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PanelHeader({ title, action }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3 px-6 py-4">
      <h3 className="text-lg font-bold text-text-primary">{title}</h3>
      {action}
    </div>
  );
}

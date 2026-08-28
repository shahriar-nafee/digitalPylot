import { cn } from "@/lib/utils";

const STATUS_STYLES = {
  success: "bg-success text-white",
  cancelled: "bg-danger text-white",
  pending: "bg-info text-white",
  default: "bg-text-muted text-white",
};

export default function StatusBadge({ status }) {
  const key = status?.toLowerCase() ?? "default";
  const style = STATUS_STYLES[key] ?? STATUS_STYLES.default;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold capitalize",
        style,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-white" />
      {status}
    </span>
  );
}

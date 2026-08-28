import { Car } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VehicleThumb({ className }) {
  return (
    <div
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-app-bg text-text-muted",
        className
      )}
    >
      <Car className="h-5 w-5" />
    </div>
  );
}

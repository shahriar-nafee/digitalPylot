import { TrendingUp, RotateCcw, ChevronUp } from "lucide-react";
import purchaseIcon from "@/assets/icons/Purchase-Icon.svg";
import salesIcon from "@/assets/icons/Sales-Icon.svg";
import earningsIcon from "@/assets/earnings.png";

export default function StatsCards() {
  return (
    <div className="flex flex-col gap-5 lg:flex-row">
      {/* Weekly Earning */}
      <div className="flex flex-2 items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-6 py-3">
        <div>
          <p className="text-base font-semibold text-brand-orange">
            Weekly Earning
          </p>
          <p className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            $95000.45
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-text-secondary">
            <span className="inline-flex items-center gap-1 font-semibold text-success">
              <ChevronUp className="h-6" />
              48%
            </span>
            increase compare to last week
          </p>
        </div>
        <img src={earningsIcon} alt="Earnings icon" className="h-20" />
      </div>

      {/* Total Sales */}
      <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-2xl px-6 py-3 bg-brand-orange">
        <div className="flex items-start justify-between">
          <img src={salesIcon} alt="Sales icon" />
          <RotateCcw className="h-4 w-4 text-white" />
        </div>
        <div className="mt-8">
          <p className="text-3xl font-extrabold text-white">10,000+</p>
          <p className="mt-1 text-sm text-white/80">No of Total Sales</p>
        </div>
      </div>

      {/* Purchased Goods */}
      <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-2xl px-6 py-3 bg-brand-navy">
        <div className="flex items-start justify-between">
          <img src={purchaseIcon} alt="Purchase icon" />
          <RotateCcw className="h-4 w-4 text-white" />
        </div>
        <div className="mt-0">
          <p className="text-3xl font-extrabold text-white">800+</p>
          <p className="mt-1 text-sm text-white/80">No of Purchased Goods</p>
        </div>
      </div>
    </div>
  );
}

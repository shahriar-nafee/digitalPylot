import { Clock } from "lucide-react";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/ui/status-badge";
import VehicleThumb from "./VehicleThumb";

function formatCurrency(amount) {
  return `$${amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function RecentTransactionsCard({
  transactions = [],
  onViewAll,
}) {
  return (
    <Panel className="flex flex-col">
      <PanelHeader
        title="Recent Transactions"
        action={
          <Button variant="outline" size="sm" onClick={onViewAll}>
            View All
          </Button>
        }
      />

      {transactions.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-muted">
          No recent transactions to show yet.
        </p>
      ) : (
        <>
          {/* Desktop / tablet: table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="bg-app-bg text-xs font-semibold uppercase tracking-wide">
                  <th className="px-6 py-3 font-semibold">#</th>
                  <th className="px-6 py-3 font-semibold">Order Details</th>
                  <th className="px-6 py-3 font-semibold">Payment</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, index) => (
                  <tr
                    key={tx.id}
                    className="border-b border-border-subtle last:border-b-0"
                  >
                    <td className="px-6 py-4 align-middle text-text-muted">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-center gap-3">
                        <VehicleThumb className="h-11 w-11" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-text-primary">
                            {tx.itemName}
                          </p>
                          <p className="flex items-center gap-1 text-xs text-text-muted">
                            <Clock className="h-3 w-3" />
                            {tx.timeAgo}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <p className="text-text-primary">{tx.paymentMethod}</p>
                      <p className="font-medium text-brand-orange">
                        #{tx.orderId}
                      </p>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-6 py-4 text-right align-middle font-semibold text-text-primary">
                      {formatCurrency(tx.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: stacked cards */}
          <ul className="flex flex-col divide-y divide-border-subtle sm:hidden">
            {transactions.map((tx, index) => (
              <li key={tx.id} className="flex flex-col gap-3 p-4 first:pt-0">
                <div className="flex items-center gap-3">
                  <VehicleThumb />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-text-primary">
                      {tx.itemName}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3 w-3" />
                      {tx.timeAgo}
                    </p>
                  </div>
                  <StatusBadge status={tx.status} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-text-primary">{tx.paymentMethod}</p>
                    <p className="font-medium text-brand-orange">
                      #{tx.orderId}
                    </p>
                  </div>
                  <p className="font-semibold text-text-primary">
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}

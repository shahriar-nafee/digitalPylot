import { Panel, PanelHeader } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import VehicleThumb from "./VehicleThumb";

export default function BestSellerCard({ products = [], onViewAll }) {
  return (
    <Panel className="flex flex-col divide-y">
      <PanelHeader
        title="Best Seller"
        action={
          <Button variant="outline" size="sm" onClick={onViewAll}>
            View All
          </Button>
        }
      />

      {products.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-muted">
          No best sellers to show yet.
        </p>
      ) : (
        <ul className="flex flex-col px-6 pb-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <VehicleThumb />

              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-text-primary">
                  {product.name}
                </p>
                <p className="text-sm text-text-muted">
                  ${product.price.toLocaleString()}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-xs text-text-muted">Sales</p>
                <p className="font-semibold text-text-primary">
                  {product.sales.toLocaleString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

import { useState } from "react";
import {
  LayoutGrid,
  UserCog,
  Box,
  LayoutTemplate,
  Clock,
  TrendingUp,
  LayoutList,
  Tags,
  Shapes,
  Package,
  SlidersHorizontal,
  ShieldCheck,
  ScanLine,
  QrCode,
  Layers,
  GitFork,
  ArrowLeftRight,
  ShoppingCart,
  FileText,
  Undo2,
  FileSignature,
  Monitor,
  ChevronRight,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", icon: LayoutGrid, hasSubmenu: true, active: true },
      { label: "Super Admin", icon: UserCog, hasSubmenu: true },
    ],
  },
  {
    label: "Inventory",
    items: [
      { label: "Products", icon: Box },
      { label: "Create Product", icon: LayoutTemplate },
      { label: "Expired Products", icon: Clock },
      { label: "Low Stocks", icon: TrendingUp },
      { label: "Category", icon: LayoutList },
      { label: "Sub Category", icon: Tags },
      { label: "Brands", icon: Shapes },
      { label: "Units", icon: Package },
      { label: "Variant Attributes", icon: SlidersHorizontal },
      { label: "Warranties", icon: ShieldCheck },
      { label: "Print Barcode", icon: ScanLine },
      { label: "Print QR Code", icon: QrCode },
    ],
  },
  {
    label: "Stock",
    items: [
      { label: "Manage Stock", icon: Layers },
      { label: "Stock Adjustment", icon: GitFork },
      { label: "Stock Transfer", icon: ArrowLeftRight },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "Sales", icon: ShoppingCart, hasSubmenu: true },
      { label: "Invoices", icon: FileText },
      { label: "Sales Return", icon: Undo2 },
      { label: "Quotation", icon: FileSignature },
      { label: "POS", icon: Monitor, hasSubmenu: true },
    ],
  },
  {
    label: "Promo",
    items: [{ label: "Promotions", icon: Megaphone }],
  },
];

function NavItem({ item, onSelect }) {
  const Icon = item.icon;
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          onSelect(item.label);
        }}
        className={cn(
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 ml-3 text-sm font-normal transition-colors hover:bg-app-bg hover:text-text-primary hover:font-medium",
          item.active &&
            "bg-brand-orange-light text-brand-orange hover:bg-brand-orange-light hover:text-brand-orange",
        )}
      >
        <Icon
          className={cn(
            "h-[18px] w-[18px] shrink-0",
            item.active
              ? "text-brand-orange"
              : "text-text-muted group-hover:text-text-primary",
          )}
        />
        <span className="flex-1 truncate">{item.label}</span>
        {item.hasSubmenu && (
          <ChevronRight
            className={cn(
              "h-4 w-4 shrink-0",
              item.active ? "text-brand-orange" : "text-text-muted",
            )}
          />
        )}
      </a>
    </li>
  );
}

export default function Sidebar({ collapsed = false }) {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside
      // className={cn(
      //   "hidden shrink-0 flex-col overflow-y-auto border-r border-border-subtle bg-surface px-4 py-6 transition-all duration-200 lg:flex",
      //   collapsed ? "w-0 px-0 opacity-0" : "w-[280px]",
      // )}
      className={cn(
        "shrink-0 flex-col overflow-y-auto border-r border-border-subtle bg-surface px-4 py-6 transition-all duration-200",
        collapsed ? "hidden w-0 px-0" : "flex w-[280px]",
        "fixed inset-y-0 left-0 z-40 lg:static lg:flex", // Fixed position on mobile
      )}
    >
      <nav className="flex flex-col gap-6">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide">
              {section.label}
            </p>
            <ul className="flex flex-col gap-1">
              {section.items.map((item) => (
                <NavItem
                  key={item.label}
                  item={{ ...item, active: item.label === active }}
                  onSelect={setActive}
                />
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

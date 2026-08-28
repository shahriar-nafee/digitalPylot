import {
  ChevronsLeft,
  ChevronDown,
  CirclePlus,
  Monitor,
  Expand,
  Mail,
  Bell,
  Settings,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import brandLogo from "@/assets/Brand-Logo.png";

function IconIndicatorButton({ children, count }) {
  return (
    <button
      type="button"
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-app-bg hover:text-text-primary"
    >
      {children}
      {count ? (
        <Badge
          variant="danger"
          size="dot"
          className="absolute bg-red-500 text-white -top-1 -right-1 text-[8px] w-2 h-4"
        >
          {count}
        </Badge>
      ) : null}
    </button>
  );
}

export default function Navbar({ onToggleSidebar }) {
  return (
    <header className="flex h-[76px] shrink-0 items-center gap-4 border-b border-border-subtle bg-surface px-6">
      {/* Logo */}
      <a href="/" className="flex shrink-0 items-center gap-2">
        <img
          src={brandLogo}
          alt="Brand Logo"
          className="w-[115px] object-cover"
        />
      </a>

      {/* Sidebar collapse toggle */}
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className="md:ml-27 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange-light text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
      >
        <ChevronsLeft className="h-4 w-4" />
      </button>

      {/* Search */}
      <div className="relative w-full max-w-[230px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <Input placeholder="Search" className="pl-9 pr-14 bg-app-bg " />
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 text-[11px] font-medium text-text-muted">
          ⌘ K
        </kbd>
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex shrink-0 items-center gap-3">
        <Button
          variant="outline"
          className="hidden items-center gap-2 text-text-secondary md:inline-flex"
        >
          <Monitor className="h-4 w-4" />
          Coming Soon
          <ChevronDown className="h-4 w-4" />
        </Button>

        <Button className="hidden items-center gap-1.5 sm:inline-flex bg-brand-orange text-white">
          <CirclePlus className="h-4 w-4" />
          Add New
        </Button>

        <Button className="hidden bg-brand-secondary text-white items-center gap-1.5 sm:inline-flex">
          <Monitor className="h-4 w-4" />
          POS
        </Button>

        <div className="mx-1 hidden h-6 w-px bg-border-subtle lg:block" />

        <button
          type="button"
          aria-label="Language"
          className="hidden h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border-subtle lg:flex"
        >
          <span
            role="img"
            aria-label="US flag"
            className="text-lg leading-none"
          >
            🇺🇸
          </span>
        </button>

        <IconIndicatorButton>
          <Expand className="h-[18px] w-[18px]" />
        </IconIndicatorButton>

        <IconIndicatorButton count="01">
          <Mail className="h-[18px] w-[18px]" />
        </IconIndicatorButton>

        <IconIndicatorButton>
          <Bell className="h-[18px] w-[18px]" />
        </IconIndicatorButton>

        <IconIndicatorButton>
          <Settings className="h-[18px] w-[18px]" />
        </IconIndicatorButton>

        <Avatar className="h-9 w-9 ring-2 ring-brand-orange-light">
          <AvatarImage
            src="https://i.pravatar.cc/72?img=13"
            alt="Mike Witzel"
          />
          <AvatarFallback>MW</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  LayoutDashboard,
  LogOut,
  Moon,
  PieChart,
  ReceiptIndianRupee,
  Search,
  Sun,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  portfolioName: string;
  lastUpdated: string;
}

const navTabs = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Holdings", href: "/dashboard/holdings", icon: Briefcase },
  { label: "Returns", href: "/dashboard/returns", icon: TrendingUp },
  { label: "Risk & Allocation", href: "/dashboard/risk", icon: PieChart },
  { label: "Tax & Reports", href: "/dashboard/tax", icon: ReceiptIndianRupee },
] as const;

export function DashboardHeader({
  portfolioName,
  lastUpdated,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      {/* Row 1: Brand + Live Pill + Actions */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={siteConfig.routes.dashboard} className="inline-flex shrink-0 items-center">
            <div className="relative h-10 w-24 overflow-hidden sm:h-11 sm:w-28">
              <Image
                src="/images/researchinfo-logo.png"
                alt="Researchinfo Logo"
                width={240}
                height={240}
                className="h-16 w-auto max-w-none -translate-y-1 object-contain sm:h-[70px]"
                priority
              />
            </div>
          </Link>

          <span className="hidden h-6 w-px bg-border sm:block" />

          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-semibold text-foreground">
              {portfolioName}
            </p>
            <p className="text-[11px] text-muted-foreground">Read-only Investor View</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Status Pill */}
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 md:inline-flex dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span>Live · {lastUpdated}</span>
          </div>

          {/* Search Hint Button */}
          <button
            type="button"
            aria-label="Search portfolio"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-muted/60 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted sm:px-3 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium md:inline">
              Ctrl K
            </kbd>
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Exit / Login Link */}
          <Link
            href={siteConfig.routes.login}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Exit</span>
          </Link>
        </div>
      </div>

      {/* Row 2: Horizontal Navigation Tabs (mobile scrollable) */}
      <nav
        aria-label="Dashboard sections"
        className="border-t border-border/70 bg-card/80"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              tab.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
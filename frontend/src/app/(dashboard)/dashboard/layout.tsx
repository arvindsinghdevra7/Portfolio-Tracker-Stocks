import { type ReactNode } from "react";
import { Info } from "lucide-react";
import { DashboardHeader } from "@/features/portfolio/components/DashboardHeader";
import { mockPortfolioSummary } from "@/features/portfolio/data/mockPortfolio";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-dvh bg-background">
      <DashboardHeader
        portfolioName={mockPortfolioSummary.portfolioName}
        lastUpdated={mockPortfolioSummary.lastUpdated}
      />

      {/* Demo Banner */}
      <div className="border-b border-amber-200 bg-amber-50/90 dark:border-amber-900/60 dark:bg-amber-950/40">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 text-xs text-amber-900 sm:px-6 dark:text-amber-200">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>
            Exploring sample demo data — backend live feed &amp; client accounts will be connected next.
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
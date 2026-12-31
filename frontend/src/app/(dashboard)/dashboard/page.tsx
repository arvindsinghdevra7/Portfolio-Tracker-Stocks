import { type Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Wallet } from "lucide-react";
import { ValueVsInvestedChart } from "@/features/portfolio/components/ValueVsInvestedChart";
import {
  mockHealthCheck,
  mockPortfolioSummary,
  mockReturnsTable,
  mockSectorAllocation,
  mockTaxSnapshot,
  mockTopGainers,
  mockTopLosers,
} from "@/features/portfolio/data/mockPortfolio";
import {
  formatINR,
  formatSignedINR,
  formatSignedPercent,
} from "@/lib/formatters";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Overview — ${siteConfig.name}`,
};

export default function DashboardOverviewPage() {
  const s = mockPortfolioSummary;
  const isTodayPositive = s.todayPnl >= 0;
  const isTotalPositive = s.unrealisedPnl >= 0;

  return (
    <div className="space-y-6">
      {/* Top KPI Summary Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Current Value</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-foreground tabular-nums">
            {formatINR(s.currentValue)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            Invested {formatINR(s.investedValue)}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Today&apos;s Returns</p>
          <p
            className={cn(
              "mt-1.5 flex items-center gap-1 text-2xl font-bold tracking-tight tabular-nums",
              isTodayPositive ? "text-gain" : "text-loss"
            )}
          >
            {isTodayPositive ? (
              <ArrowUpRight className="h-5 w-5" />
            ) : (
              <ArrowDownRight className="h-5 w-5" />
            )}
            {formatSignedINR(s.todayPnl)}
          </p>
          <p
            className={cn(
              "mt-1 text-xs font-medium tabular-nums",
              isTodayPositive ? "text-gain" : "text-loss"
            )}
          >
            {formatSignedPercent(s.todayPnlPercent)} today
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Unrealised P&amp;L</p>
          <p
            className={cn(
              "mt-1.5 text-2xl font-bold tracking-tight tabular-nums",
              isTotalPositive ? "text-gain" : "text-loss"
            )}
          >
            {formatSignedINR(s.unrealisedPnl)}
          </p>
          <p
            className={cn(
              "mt-1 text-xs font-medium tabular-nums",
              isTotalPositive ? "text-gain" : "text-loss"
            )}
          >
            {formatSignedPercent(s.unrealisedPnlPercent)} overall
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Available Cash</p>
          <p className="mt-1.5 flex items-center gap-2 text-2xl font-bold tracking-tight text-foreground tabular-nums">
            <Wallet className="h-5 w-5 text-primary" />
            {formatINR(s.cashBalance)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            Total incl. cash: {formatINR(s.currentValue + s.cashBalance)}
          </p>
        </div>
      </section>

      {/* Main Row: Value vs Invested Chart + Right KPI Rail */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ValueVsInvestedChart />
        </div>

        <div className="flex flex-col gap-3 lg:col-span-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-foreground">
              Key metrics
            </h2>
            <div className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-muted-foreground">Yearly return (XIRR)</span>
                <span className="font-semibold text-gain tabular-nums">
                  {formatSignedPercent(s.xirrPercent)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-muted-foreground">vs {s.benchmarkName}</span>
                <span className="font-semibold text-gain tabular-nums">
                  +{s.vsBenchmarkPp.toFixed(2)} pp
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-muted-foreground">Market sensitivity (Beta)</span>
                <span className="font-semibold text-foreground tabular-nums">
                  {s.beta.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-muted-foreground">Portfolio P/E ratio</span>
                <span className="font-semibold text-foreground tabular-nums">
                  {s.portfolioPe.toFixed(1)}×
                </span>
              </div>
            </div>
          </div>

          {/* Health Check Widget */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <h2 className="text-base font-semibold text-foreground">
                  Health check
                </h2>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-gain text-sm font-bold text-gain">
                {mockHealthCheck.grade}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Score:{" "}
              <span className="font-semibold text-foreground">
                {mockHealthCheck.score}/100
              </span>{" "}
              · Reward for risk (Sharpe): {mockHealthCheck.sharpeRatio}
            </p>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-muted/70 px-3 py-2 text-xs">
              <span className="text-muted-foreground">Biggest fall (Max drawdown)</span>
              <span className="font-semibold text-loss tabular-nums">
                {mockHealthCheck.maxDrawdownPercent}%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row 1: Returns Over Time + Today's Movers */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Returns Table */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-6">
          <h2 className="mb-3 text-base font-semibold text-foreground">
            Returns over time
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="pb-2 font-medium">Period</th>
                  <th className="pb-2 text-right font-medium">You</th>
                  <th className="pb-2 text-right font-medium">{s.benchmarkName}</th>
                  <th className="pb-2 text-right font-medium">Difference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                {mockReturnsTable.map((row) => {
                  const diff = row.portfolioPercent - row.benchmarkPercent;
                  return (
                    <tr key={row.period}>
                      <td className="py-2.5 font-medium text-foreground">{row.period}</td>
                      <td className="py-2.5 text-right text-gain">
                        {formatSignedPercent(row.portfolioPercent)}
                      </td>
                      <td className="py-2.5 text-right text-muted-foreground">
                        {formatSignedPercent(row.benchmarkPercent)}
                      </td>
                      <td
                        className={cn(
                          "py-2.5 text-right font-semibold",
                          diff >= 0 ? "text-gain" : "text-loss"
                        )}
                      >
                        {diff >= 0 ? "+" : ""}
                        {diff.toFixed(2)} pp
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Movers */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-6">
          <h2 className="mb-3 text-base font-semibold text-foreground">
            Today&apos;s movers
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-gain">
                Gainers
              </p>
              {mockTopGainers.map((m) => (
                <div
                  key={m.symbol}
                  className="flex items-center justify-between rounded-lg bg-emerald-50/70 px-3 py-2 text-xs dark:bg-emerald-950/30"
                >
                  <div>
                    <p className="font-semibold text-foreground">{m.symbol}</p>
                    <p className="text-[11px] text-muted-foreground">{m.companyName}</p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="font-semibold text-foreground">{formatINR(m.ltp, true)}</p>
                    <p className="font-medium text-gain">
                      {formatSignedPercent(m.changePercent)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-loss">
                Losers
              </p>
              {mockTopLosers.map((m) => (
                <div
                  key={m.symbol}
                  className="flex items-center justify-between rounded-lg bg-red-50/70 px-3 py-2 text-xs dark:bg-red-950/30"
                >
                  <div>
                    <p className="font-semibold text-foreground">{m.symbol}</p>
                    <p className="text-[11px] text-muted-foreground">{m.companyName}</p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="font-semibold text-foreground">{formatINR(m.ltp, true)}</p>
                    <p className="font-medium text-loss">
                      {formatSignedPercent(m.changePercent)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row 2: Sector Allocation + Tax Snapshot */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-7">
          <h2 className="mb-4 text-base font-semibold text-foreground">
            Sector allocation
          </h2>
          <div className="space-y-3">
            {mockSectorAllocation.map((sec) => (
              <div key={sec.sector} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{sec.sector}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {sec.weightPercent.toFixed(1)}% ·{" "}
                    <span className="font-medium text-gain">
                      {formatSignedPercent(sec.returnPercent)}
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${sec.weightPercent}%`,
                      backgroundColor: sec.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-5">
          <h2 className="text-base font-semibold text-foreground">
            Tax this year ({mockTaxSnapshot.financialYear})
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            LTCG exemption tracking (₹1.25L tax-free limit)
          </p>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2.5">
              <span className="text-muted-foreground">Tax-free LTCG left</span>
              <span className="font-semibold text-foreground tabular-nums">
                {formatINR(mockTaxSnapshot.ltcgExemptionLeft)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2.5">
              <span className="text-muted-foreground">Unrealised long-term gains</span>
              <span className="font-semibold text-gain tabular-nums">
                {formatINR(mockTaxSnapshot.unrealisedLtcg)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2.5">
              <span className="text-muted-foreground">Turning long-term in 30 days</span>
              <span className="font-semibold text-primary tabular-nums">
                {mockTaxSnapshot.turningLongTermSoon} holdings
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
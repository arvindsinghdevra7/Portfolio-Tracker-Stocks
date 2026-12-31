"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { formatCompactINR, formatINR } from "@/lib/formatters";
import { mockChartDataByRange } from "@/features/portfolio/data/mockPortfolio";
import { type TimeRange } from "@/features/portfolio/types/portfolio.types";

const ranges: TimeRange[] = ["1M", "3M", "6M", "1Y", "ALL"];

export function ValueVsInvestedChart() {
  const [range, setRange] = useState<TimeRange>("1Y");
  const data = mockChartDataByRange[range];

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Value vs invested
          </h2>
          <p className="text-xs text-muted-foreground">
            Portfolio growth compared against invested capital &amp; Nifty 50
          </p>
        </div>

        {/* Range Switcher Pills */}
        <div className="inline-flex rounded-lg bg-muted p-1">
          {ranges.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRange(item)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer",
                range === item
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          Portfolio Value
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Nifty 50 (same cashflows)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
          Invested Capital
        </span>
      </div>

      {/* Responsive Chart */}
      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="portfolioFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#b91c1c" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#b91c1c" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(value: number) => formatCompactINR(value)}
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              width={62}
            />
            <Tooltip
              formatter={(value, name) => [
                formatINR(Number(value)),
                name === "portfolio"
                  ? "Portfolio"
                  : name === "benchmark"
                  ? "Nifty 50"
                  : "Invested",
              ]}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="invested"
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="transparent"
            />
            <Area
              type="monotone"
              dataKey="benchmark"
              stroke="#059669"
              strokeWidth={1.8}
              fill="transparent"
            />
            <Area
              type="monotone"
              dataKey="portfolio"
              stroke="#b91c1c"
              strokeWidth={2.5}
              fill="url(#portfolioFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
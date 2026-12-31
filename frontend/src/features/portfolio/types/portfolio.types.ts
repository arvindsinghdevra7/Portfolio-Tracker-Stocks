export type TimeRange = "1M" | "3M" | "6M" | "1Y" | "ALL";

export type MarketCapCategory = "Large Cap" | "Mid Cap" | "Small Cap" | "Micro Cap";

export interface PortfolioSummary {
  portfolioName: string;
  lastUpdated: string;
  currentValue: number;
  investedValue: number;
  cashBalance: number;
  unrealisedPnl: number;
  unrealisedPnlPercent: number;
  todayPnl: number;
  todayPnlPercent: number;
  xirrPercent: number;
  benchmarkName: string;
  vsBenchmarkPp: number;
  beta: number;
  portfolioPe: number;
}

export interface ChartPoint {
  date: string;
  portfolio: number;
  invested: number;
  benchmark: number;
}

export interface ReturnPeriod {
  period: string;
  portfolioPercent: number;
  benchmarkPercent: number;
}

export interface MoverItem {
  symbol: string;
  companyName: string;
  ltp: number;
  changeAmount: number;
  changePercent: number;
}

export interface SectorSlice {
  sector: string;
  weightPercent: number;
  returnPercent: number;
  color: string;
}

export interface HealthCheckSummary {
  grade: "A" | "B" | "C" | "D";
  score: number;
  edgeOverIndexPp: number;
  sharpeRatio: number;
  maxDrawdownPercent: number;
}

export interface TaxSnapshot {
  financialYear: string;
  ltcgExemptionLeft: number;
  ltcgExemptionLimit: number;
  unrealisedLtcg: number;
  turningLongTermSoon: number;
}
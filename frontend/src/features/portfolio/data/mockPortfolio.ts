import {
  type ChartPoint,
  type HealthCheckSummary,
  type MoverItem,
  type PortfolioSummary,
  type ReturnPeriod,
  type SectorSlice,
  type TaxSnapshot,
  type TimeRange,
} from "@/features/portfolio/types/portfolio.types";

export const mockPortfolioSummary: PortfolioSummary = {
  portfolioName: "Demo Investor Portfolio",
  lastUpdated: "15:28 IST",
  currentValue: 1842650,
  investedValue: 1410000,
  cashBalance: 64500,
  unrealisedPnl: 432650,
  unrealisedPnlPercent: 30.68,
  todayPnl: 14820,
  todayPnlPercent: 0.81,
  xirrPercent: 18.42,
  benchmarkName: "Nifty 50",
  vsBenchmarkPp: 4.16,
  beta: 0.92,
  portfolioPe: 24.8,
};

export const mockChartDataByRange: Record<TimeRange, ChartPoint[]> = {
  "1M": [
    { date: "02 Dec", portfolio: 1768000, invested: 1410000, benchmark: 1712000 },
    { date: "08 Dec", portfolio: 1792000, invested: 1410000, benchmark: 1724000 },
    { date: "14 Dec", portfolio: 1781000, invested: 1410000, benchmark: 1719000 },
    { date: "20 Dec", portfolio: 1815000, invested: 1410000, benchmark: 1741000 },
    { date: "26 Dec", portfolio: 1827800, invested: 1410000, benchmark: 1752000 },
    { date: "30 Dec", portfolio: 1842650, invested: 1410000, benchmark: 1760500 },
  ],
  "3M": [
    { date: "Oct W1", portfolio: 1685000, invested: 1360000, benchmark: 1645000 },
    { date: "Oct W3", portfolio: 1710000, invested: 1380000, benchmark: 1658000 },
    { date: "Nov W1", portfolio: 1702000, invested: 1380000, benchmark: 1662000 },
    { date: "Nov W3", portfolio: 1754000, invested: 1410000, benchmark: 1701000 },
    { date: "Dec W2", portfolio: 1792000, invested: 1410000, benchmark: 1724000 },
    { date: "Dec W4", portfolio: 1842650, invested: 1410000, benchmark: 1760500 },
  ],
  "6M": [
    { date: "Jul", portfolio: 1510000, invested: 1260000, benchmark: 1488000 },
    { date: "Aug", portfolio: 1585000, invested: 1310000, benchmark: 1545000 },
    { date: "Sep", portfolio: 1642000, invested: 1330000, benchmark: 1598000 },
    { date: "Oct", portfolio: 1705000, invested: 1380000, benchmark: 1652000 },
    { date: "Nov", portfolio: 1754000, invested: 1410000, benchmark: 1701000 },
    { date: "Dec", portfolio: 1842650, invested: 1410000, benchmark: 1760500 },
  ],
  "1Y": [
    { date: "Jan", portfolio: 1210000, invested: 1080000, benchmark: 1205000 },
    { date: "Mar", portfolio: 1295000, invested: 1130000, benchmark: 1268000 },
    { date: "May", portfolio: 1388000, invested: 1180000, benchmark: 1349000 },
    { date: "Jul", portfolio: 1510000, invested: 1260000, benchmark: 1488000 },
    { date: "Sep", portfolio: 1642000, invested: 1330000, benchmark: 1598000 },
    { date: "Nov", portfolio: 1754000, invested: 1410000, benchmark: 1701000 },
    { date: "Dec", portfolio: 1842650, invested: 1410000, benchmark: 1760500 },
  ],
  ALL: [
    { date: "2023", portfolio: 620000, invested: 600000, benchmark: 615000 },
    { date: "H1 24", portfolio: 845000, invested: 780000, benchmark: 812000 },
    { date: "H2 24", portfolio: 1068000, invested: 950000, benchmark: 1015000 },
    { date: "H1 25", portfolio: 1295000, invested: 1130000, benchmark: 1268000 },
    { date: "H2 25", portfolio: 1585000, invested: 1310000, benchmark: 1545000 },
    { date: "2026", portfolio: 1842650, invested: 1410000, benchmark: 1760500 },
  ],
};

export const mockReturnsTable: ReturnPeriod[] = [
  { period: "1 Month", portfolioPercent: 4.22, benchmarkPercent: 2.83 },
  { period: "3 Months", portfolioPercent: 9.35, benchmarkPercent: 7.02 },
  { period: "6 Months", portfolioPercent: 14.8, benchmarkPercent: 11.45 },
  { period: "1 Year", portfolioPercent: 24.6, benchmarkPercent: 19.1 },
  { period: "Since Inception", portfolioPercent: 30.68, benchmarkPercent: 23.45 },
];

export const mockTopGainers: MoverItem[] = [
  { symbol: "SUNPHARMA", companyName: "Sun Pharma Ind.", ltp: 1894.5, changeAmount: 48.2, changePercent: 2.61 },
  { symbol: "ICICIBANK", companyName: "ICICI Bank Ltd.", ltp: 1342.1, changeAmount: 24.6, changePercent: 1.87 },
  { symbol: "TCS", companyName: "Tata Consultancy", ltp: 4218.0, changeAmount: 61.5, changePercent: 1.48 },
];

export const mockTopLosers: MoverItem[] = [
  { symbol: "TATAMOTORS", companyName: "Tata Motors Ltd.", ltp: 812.4, changeAmount: -14.8, changePercent: -1.79 },
  { symbol: "HDFCBANK", companyName: "HDFC Bank Ltd.", ltp: 1738.2, changeAmount: -16.1, changePercent: -0.92 },
  { symbol: "INFY", companyName: "Infosys Ltd.", ltp: 1906.8, changeAmount: -8.4, changePercent: -0.44 },
];

export const mockSectorAllocation: SectorSlice[] = [
  { sector: "Financial Services", weightPercent: 31.4, returnPercent: 24.8, color: "#b91c1c" },
  { sector: "Information Technology", weightPercent: 22.1, returnPercent: 18.2, color: "#2563eb" },
  { sector: "Pharma & Healthcare", weightPercent: 16.5, returnPercent: 34.6, color: "#059669" },
  { sector: "Automobile", weightPercent: 14.0, returnPercent: 21.4, color: "#d97706" },
  { sector: "Capital Goods & Energy", weightPercent: 16.0, returnPercent: 28.9, color: "#6d28d9" },
];

export const mockHealthCheck: HealthCheckSummary = {
  grade: "B",
  score: 76,
  edgeOverIndexPp: 4.16,
  sharpeRatio: 1.28,
  maxDrawdownPercent: -11.4,
};

export const mockTaxSnapshot: TaxSnapshot = {
  financialYear: "FY 2026–27",
  ltcgExemptionLeft: 92500,
  ltcgExemptionLimit: 125000,
  unrealisedLtcg: 284000,
  turningLongTermSoon: 2,
};
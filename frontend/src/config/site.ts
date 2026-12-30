export const siteConfig = {
  name: "Researchinfo Portfolio",
  tagline: "Track your Indian portfolio with clarity.",
  description:
    "Institutional-grade portfolio analytics, risk metrics, tax tracking, and research reports for Indian investors and advisors.",
  disclaimer:
    "Analytics & research platform only — not SEBI-registered investment advice.",
  routes: {
    home: "/",
    login: "/login",
    adminLogin: "/admin/login",
    dashboard: "/dashboard",
    adminDashboard: "/admin",
    terms: "/terms",
    privacy: "/privacy",
  },
} as const;
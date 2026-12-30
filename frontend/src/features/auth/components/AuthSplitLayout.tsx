import { type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileSpreadsheet, ShieldCheck, TrendingUp } from "lucide-react";
import { siteConfig } from "@/config/site";

interface AuthSplitLayoutProps {
  children: ReactNode;
}

const highlights = [
  {
    icon: TrendingUp,
    title: "Institutional returns & risk",
    description:
      "XIRR, benchmark comparison vs Nifty 50, drawdown, Beta, Sharpe & correlation — explained in plain words.",
  },
  {
    icon: FileSpreadsheet,
    title: "Broker import & gap diagnostics",
    description:
      "Upload Excel/CSV holdings with automatic symbol matching, sector mapping & live market prices.",
  },
  {
    icon: ShieldCheck,
    title: "Tax, rationale & research in one place",
    description:
      "STCG/LTCG tracking with ₹1.25L exemption plus advisor stock rationale and research reports.",
  },
] as const;

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-x-hidden lg:h-dvh lg:overflow-hidden"
      style={{
        background:
          "linear-gradient(125deg, #f9fafb 0%, #f7f8fa 52%, #fdf1ee 82%, #f8e5e0 100%)",
      }}
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,24,39,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Soft blush ambient glow on bottom-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
        style={{ background: "#f5c2b8" }}
      />

      {/* Clean White Top Header Bar */}
      <header className="relative z-10 shrink-0 border-b border-border/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <Link href={siteConfig.routes.home} className="inline-flex items-center gap-3">
            <div className="relative h-12 w-28 overflow-hidden sm:h-14 sm:w-32">
              <Image
                src="/images/researchinfo-logo.png"
                alt="Researchinfo Logo"
                width={260}
                height={260}
                className="h-[74px] w-auto max-w-none -translate-y-1 object-contain sm:h-20"
                priority
              />
            </div>
            <span className="h-7 w-px bg-border" />
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                Portfolio Tracker Platform
              </span>
            </div>
          </Link>

          <Link
            href={siteConfig.routes.adminLogin}
            className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Admin Login →
          </Link>
        </div>
      </header>

      {/* Main Centered 2-Column Content */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-6 sm:px-8 lg:min-h-0 lg:py-4">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Props & 3 Crisp White Cards */}
          <section className="hidden space-y-5 lg:col-span-6 lg:block xl:col-span-7">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Indian Equities · Mutual Funds · Research
              </span>

              <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-foreground xl:text-[42px] xl:leading-[1.12]">
                {siteConfig.tagline}
              </h1>

              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                {siteConfig.description}
              </p>
            </div>

            <div className="max-w-lg space-y-3">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-border/80 bg-white/95 p-3.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-md xl:p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-red-100 bg-red-50 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-muted-foreground">
              {siteConfig.disclaimer}
            </p>
          </section>

          {/* Right Column: Login Card */}
          <section className="mx-auto w-full max-w-[420px] lg:col-span-6 lg:ml-auto lg:mr-0 xl:col-span-5">
            {children}
          </section>
        </div>
      </main>
    </div>
  );
}

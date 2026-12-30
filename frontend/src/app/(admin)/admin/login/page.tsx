import { type Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdminLoginCard } from "@/features/auth/components/AdminLoginCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Admin Login — ${siteConfig.name}`,
  description: "Authorised administrator sign-in for Researchinfo Portfolio Tracker.",
};

export default function AdminLoginPage() {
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

      {/* Soft blush glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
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
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
              Admin Console
            </span>
          </Link>

          <Link
            href={siteConfig.routes.login}
            className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Investor Login →
          </Link>
        </div>
      </header>

      {/* Centered Admin Login Card */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-8 lg:min-h-0 lg:py-4">
        <AdminLoginCard />
      </main>
    </div>
  );
}


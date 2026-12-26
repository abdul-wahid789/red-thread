import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";

const destinations = [
  {
    title: "Index / Home",
    subtitle: "Live regional demand & blood availability",
    href: "/",
    featured: true,
  },
  {
    title: "Donation Requests",
    subtitle: "Browse urgent hospital & ward requests",
    href: "/blood-requests",
    featured: false,
  },
  {
    title: "Search Donors",
    subtitle: "Filter verified donors by blood group & district",
    href: "/search",
    featured: false,
  },
  {
    title: "Dashboard",
    subtitle: "Manage requests, cooldowns & profile",
    href: "/dashboard",
    featured: false,
  },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />

      <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden bg-[#0B1120] px-5 py-14 text-white sm:px-6 lg:px-8">
        {/* Deep crimson-navy radial gradient */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_85%_at_75%_65%,rgba(185,28,28,0.68),transparent_68%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(153,27,27,0.32),transparent_70%)]"
          aria-hidden="true"
        />

        {/* Centerpiece: 4  [Card]  4 */}
        <div className="flex w-full max-w-6xl items-center justify-center gap-6 lg:gap-12">
          {/* Left Giant 4 */}
          <div
            className="relative hidden select-none md:flex items-center justify-center"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="absolute -top-2 left-2 size-11 text-red-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 7l10 10" />
              <path d="M17 7v10H7" />
            </svg>
            <span className="text-[180px] leading-none font-extrabold tracking-tighter text-white drop-shadow-lg lg:text-[250px]">
              4
            </span>
          </div>

          {/* Center White Card */}
          <div className="w-full max-w-[340px] rounded-2xl border border-white/20 bg-white p-6 text-slate-900 shadow-2xl sm:max-w-[370px] sm:p-7">
            <div className="text-center">
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-red-600 uppercase">
                ··· 404 Error ···
              </p>
              <h1 className="mt-2 text-xl font-bold tracking-[-0.02em] text-slate-900 sm:text-2xl">
                Sorry, page not found
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Go to other sections to explore RedThread&apos;s live dispatch
                network.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              {destinations.map((dest) => (
                <Link
                  key={dest.href}
                  href={dest.href}
                  className={`group flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                    dest.featured
                      ? "border-red-200 bg-red-50/90 hover:border-red-300 hover:bg-red-50"
                      : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-100/80"
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        dest.featured ? "text-red-900" : "text-slate-900"
                      }`}
                    >
                      {dest.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">
                      {dest.subtitle}
                    </p>
                  </div>

                  <span
                    className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105 ${
                      dest.featured
                        ? "bg-[#DC2626] text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Giant 4 */}
          <div
            className="relative hidden select-none md:flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-[180px] leading-none font-extrabold tracking-tighter text-white drop-shadow-lg lg:text-[250px]">
              4
            </span>
            <svg
              viewBox="0 0 24 24"
              className="absolute bottom-0 left-3 size-11 text-red-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 17L7 7" />
              <path d="M7 17V7h10" />
            </svg>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

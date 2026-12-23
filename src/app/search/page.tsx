"use client";

import { useState, type FormEvent } from "react";
import {
  Droplet,
  Loader2,
  MapPin,
  Printer,
  RotateCcw,
  Search,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { UserAvatar } from "@/components/layout/UserMenu";
import { Navbar } from "@/components/navbar";
import { DonorPrintSheet } from "@/components/search/DonorPrintSheet";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { searchPublicDonors, type PublicDonor } from "@/lib/api/donors";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

const quickExamples = [
  { bloodGroup: "O-", district: "Dhaka", upazila: "Dhanmondi" },
  { bloodGroup: "A+", district: "Dhaka", upazila: "Mirpur" },
  { bloodGroup: "B+", district: "Chattogram", upazila: "Panchlaish" },
] as const;

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [donors, setDonors] = useState<PublicDonor[]>([]);
  const [printDonors, setPrintDonors] = useState<PublicDonor[]>([]);
  const [printMeta, setPrintMeta] = useState({
    generatedAt: "",
    docRef: "RT-DIR-2026",
  });
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [printing, setPrinting] = useState(false);

  const upazilas = district ? getUpazilasByDistrict(district) : [];

  const handleDistrictChange = (nextDistrict: string | null) => {
    const resolved = nextDistrict ?? "";
    setDistrict(resolved);
    setUpazila("");
  };

  const runSearch = async (params: {
    bloodGroup: string;
    district: string;
    upazila: string;
  }) => {
    if (!params.bloodGroup && !params.district && !params.upazila) {
      notify.warning("Select at least a blood group, district, or upazila.");
      return;
    }

    setLoading(true);
    setHasSearched(true);
    try {
      const results = await searchPublicDonors({
        bloodGroup: params.bloodGroup || undefined,
        district: params.district || undefined,
        upazila: params.upazila || undefined,
      });
      setDonors(results);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to search donors."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void runSearch({ bloodGroup, district, upazila });
  };

  const handleReset = () => {
    setBloodGroup("");
    setDistrict("");
    setUpazila("");
    setDonors([]);
    setHasSearched(false);
  };

  const handleQuickDemo = (demo: (typeof quickExamples)[number]) => {
    setBloodGroup(demo.bloodGroup);
    setDistrict(demo.district);
    setUpazila(demo.upazila);
    void runSearch(demo);
  };

  const handlePrintAll = async () => {
    setPrinting(true);
    try {
      const allMatching = await searchPublicDonors({
        bloodGroup: bloodGroup || undefined,
        district: district || undefined,
        upazila: upazila || undefined,
        all: true,
      });

      if (allMatching.length === 0) {
        notify.warning("No matching donors to print.");
        return;
      }

      const now = new Date();
      const generatedAt = now.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const mmdd = `${String(now.getMonth() + 1).padStart(2, "0")}${String(
        now.getDate()
      ).padStart(2, "0")}`;

      setPrintDonors(allMatching);
      setPrintMeta({
        generatedAt,
        docRef: `RT-DIR-${now.getFullYear()}-${mmdd}`,
      });

      setTimeout(() => {
        window.print();
      }, 100);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to prepare print sheet."
      );
    } finally {
      setPrinting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />

        <main className="flex-1">
          {/* Banner + Search Form Card */}
          <section className="relative isolate overflow-hidden border-b border-line bg-[#0B1120] text-slate-50 print:hidden">
            <div
              className="absolute inset-0 bg-linear-to-br from-[#0F172A]/95 via-[#7F1D1D]/85 to-[#DC2626]/70 dark:bg-linear-to-b dark:from-[#0B1120]/90 dark:via-[#0F172A]/80 dark:to-[#0B1120]/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(153,27,27,0.38),transparent_70%)] dark:block"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-6 lg:px-8">
              <div className="flex max-w-2xl flex-col gap-3">
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wider text-slate-200 uppercase">
                  <Search className="size-3" aria-hidden="true" />
                  Public Donor Directory · /search
                </p>
                <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                  Find Verified Blood Donors Near You
                </h1>
                <p className="text-sm leading-[1.6] text-slate-200">
                  Filter by blood group, district, and upazila to locate active,
                  recovery-eligible donors across Bangladesh.
                </p>
              </div>

              {/* Search Bar Card */}
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 items-end gap-3 rounded-xl border border-line bg-paper p-4 text-ink shadow-[0_12px_32px_-16px_rgba(15,23,42,0.35)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto]"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="search-blood"
                    className="text-xs font-medium text-ink-muted"
                  >
                    Blood Group
                  </label>
                  <Select
                    value={bloodGroup}
                    onValueChange={(val) => setBloodGroup(val ?? "")}
                  >
                    <SelectTrigger id="search-blood">
                      <SelectValue placeholder="Select group" />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodGroups.map((group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="search-district"
                    className="text-xs font-medium text-ink-muted"
                  >
                    District
                  </label>
                  <Select
                    value={district}
                    onValueChange={handleDistrictChange}
                  >
                    <SelectTrigger id="search-district">
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="search-upazila"
                    className="text-xs font-medium text-ink-muted"
                  >
                    Upazila
                  </label>
                  <Select
                    value={upazila}
                    disabled={!district}
                    onValueChange={(val) => setUpazila(val ?? "")}
                  >
                    <SelectTrigger id="search-upazila">
                      <SelectValue placeholder="Select upazila" />
                    </SelectTrigger>
                    <SelectContent>
                      {upazilas.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Search className="size-4" aria-hidden="true" />
                  )}
                  Search Donors
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset search filters"
                  title="Reset filters"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-line bg-surface px-3 text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </section>

          {/* Results / Default State */}
          <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 print:hidden">
            {!hasSearched ? (
              <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-xl border border-line bg-paper p-8 text-center sm:p-10">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
                  <Droplet className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-ink">
                    Ready to Search Verified Donors
                  </h2>
                  <p className="mt-1.5 text-sm leading-[1.6] text-ink-muted">
                    By default, no donor profiles are displayed until you run a
                    search. Choose a blood group, district, and upazila above,
                    then click <strong className="text-ink">Search Donors</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <span className="text-xs text-ink-muted">
                    Quick demo search:
                  </span>
                  {quickExamples.map((demo) => (
                    <button
                      key={`${demo.bloodGroup}-${demo.upazila}`}
                      type="button"
                      onClick={() => handleQuickDemo(demo)}
                      className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-thread hover:bg-thread-soft hover:text-thread-ink"
                    >
                      {demo.bloodGroup} · {demo.district}, {demo.upazila}
                    </button>
                  ))}
                </div>
              </div>
            ) : loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 rounded-xl border border-line bg-paper p-5"
                  >
                    <Skeleton className="size-11 rounded-full" />
                    <div className="flex flex-1 flex-col gap-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                    <Skeleton className="h-6 w-10" />
                  </div>
                ))}
              </div>
            ) : donors.length === 0 ? (
              <div className="mx-auto flex max-w-lg flex-col items-center gap-3 rounded-xl border border-line bg-paper p-10 text-center">
                <Droplet className="size-8 text-ink-muted" aria-hidden="true" />
                <h2 className="text-base font-semibold text-ink">
                  No matching donors found
                </h2>
                <p className="text-sm text-ink-muted">
                  Try widening your search to another upazila or district.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex h-9 items-center rounded-md border border-line bg-surface px-4 text-xs font-medium text-ink hover:border-ink"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-medium text-ink">
                    Found{" "}
                    <span className="font-mono font-semibold text-thread">
                      {donors.length}
                    </span>{" "}
                    matching {donors.length === 1 ? "donor" : "donors"}
                  </p>
                  <button
                    type="button"
                    disabled={printing}
                    onClick={handlePrintAll}
                    className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:border-ink disabled:opacity-60 print:hidden"
                  >
                    {printing ? (
                      <Loader2
                        className="size-3.5 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Printer className="size-3.5" aria-hidden="true" />
                    )}
                    {printing ? "Preparing..." : "Print / Save PDF"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {donors.map((donor, idx) => (
                    <motion.article
                      key={donor.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: idx * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <UserAvatar
                          user={{
                            name: donor.name,
                            email: "",
                            image: donor.image,
                          }}
                          size="md"
                        />
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-ink">
                            {donor.name}
                          </h3>
                          <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-ink-muted">
                            <MapPin
                              className="size-3.5 shrink-0 text-thread"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {donor.district || "Bangladesh"}
                              {donor.upazila ? `, ${donor.upazila}` : ""}
                            </span>
                          </p>
                        </div>
                      </div>

                      {donor.bloodGroup && (
                        <Badge
                          variant="outline"
                          className="shrink-0 border-thread/30 bg-thread-soft px-2.5 py-1 font-mono text-xs font-semibold text-thread-ink"
                        >
                          {donor.bloodGroup}
                        </Badge>
                      )}
                    </motion.article>
                  ))}
                </div>
              </div>
            )}
          </section>

          <DonorPrintSheet
            donors={printDonors.length > 0 ? printDonors : donors}
            bloodGroup={bloodGroup}
            district={district}
            upazila={upazila}
            generatedAt={printMeta.generatedAt}
            docRef={printMeta.docRef}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

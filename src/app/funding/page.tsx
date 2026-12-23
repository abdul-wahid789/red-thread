"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppBreadcrumb } from "@/components/dashboard/DashboardBreadcrumb";
import { FundingView } from "@/components/funding/FundingView";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";

export default function FundingPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <AppBreadcrumb />
        {isPending || !user ? (
          <div className="flex flex-col gap-4">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : (
          <FundingView />
        )}
      </main>
      <Footer />
    </div>
  );
}

import { Suspense } from "react";
import { BloodRequestDetailsView } from "@/components/blood-requests/BloodRequestDetailsView";
import { RequestDetailSkeleton } from "@/components/dashboard/RequestDetailSkeleton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";

export default function BloodRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-surface">
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <RequestDetailSkeleton />
          </main>
          <Footer />
        </div>
      }
    >
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <BloodRequestDetailsView />
        </main>
        <Footer />
      </div>
    </Suspense>
  );
}

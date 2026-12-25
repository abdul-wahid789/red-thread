import { Suspense } from "react";
import { BloodRequestDetailsView } from "@/components/blood-requests/BloodRequestDetailsView";
import { RequestDetailSkeleton } from "@/components/dashboard/RequestDetailSkeleton";

export default function DashboardDonationRequestDetailsPage() {
  return (
    <Suspense fallback={<RequestDetailSkeleton />}>
      <BloodRequestDetailsView inDashboard />
    </Suspense>
  );
}

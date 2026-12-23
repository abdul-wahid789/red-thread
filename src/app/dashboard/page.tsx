"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import {
  normalizeDashboardRole,
} from "@/components/dashboard/DashboardShell";
import { DonorOverview } from "@/components/dashboard/DonorOverview";
import { OverviewSkeleton } from "@/components/dashboard/OverviewSkeleton";
import { StaffOverview } from "@/components/dashboard/StaffOverview";
import { notify } from "@/components/toast";
import {
  getDashboardOverview,
  type DashboardOverviewData,
  type DonationRequestItem,
} from "@/lib/api/dashboard";
import { useSession } from "@/lib/auth-client";

export default function DashboardOverviewPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<DashboardOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = session?.user;
  const role = normalizeDashboardRole(
    (user as { role?: string } | undefined)?.role
  );

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    getDashboardOverview()
      .then((res) => {
        if (!cancelled) {
          setError("");
          setData(res);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Could not load dashboard overview.";
          setError(msg);
          notify.error(msg);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleRequestsChange = (nextRequests: DonationRequestItem[]) => {
    setData((prev) =>
      prev ? { ...prev, recentRequests: nextRequests } : prev
    );
  };

  if (loading || !data) {
    if (error && !loading) {
      return (
        <div className="rounded-lg border border-thread/30 bg-paper p-6 text-center">
          <p className="text-sm font-medium text-thread">{error}</p>
          <p className="mt-1 text-xs text-ink-muted">
            Make sure the Express server is running and reachable.
          </p>
        </div>
      );
    }

    return <OverviewSkeleton role={role} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      {role === "admin" || role === "volunteer" ? (
        <StaffOverview
          userName={user?.name ?? "Coordinator"}
          data={
            data.role === "admin" || data.role === "volunteer"
              ? data
              : {
                  role,
                  stats: {
                    totalUsers: 0,
                    totalFundingBdt: 0,
                    totalRequests: data.stats.totalRequests,
                    pendingRequests: data.stats.pendingRequests,
                    inProgressRequests: data.stats.inProgressRequests,
                    completedRequests: data.stats.completedRequests,
                  },
                  activity: data.activity,
                  recentRequests: data.recentRequests,
                }
          }
          onRequestsChange={handleRequestsChange}
        />
      ) : (
        <DonorOverview
          userName={user?.name ?? "Donor"}
          data={
            data.role === "donor"
              ? data
              : {
                  role: "donor",
                  stats: {
                    totalRequests: data.stats.totalRequests,
                    pendingRequests: data.stats.pendingRequests,
                    inProgressRequests: data.stats.inProgressRequests,
                    completedRequests: data.stats.completedRequests,
                    recoveryDaysRemaining: 0,
                    donationsCompleted: 0,
                  },
                  activity: data.activity,
                  recentRequests: data.recentRequests,
                }
          }
          onRequestsChange={handleRequestsChange}
        />
      )}
    </MotionConfig>
  );
}

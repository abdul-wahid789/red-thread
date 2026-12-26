import { apiFetch } from "./client";

export type DashboardRole = "donor" | "volunteer" | "admin";
export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export interface MonthlyActivityPoint {
  month: string;
  completed: number;
  pending: number;
}

export interface ConfirmedDonorInfo {
  donorId: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  confirmedAt?: string;
}

export interface DonationRequestItem {
  _id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  unitsNeeded?: number;
  confirmedUnits?: number;
  confirmedDonors?: ConfirmedDonorInfo[];
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: DonationStatus;
  donorId?: string;
  donorName?: string;
  donorEmail?: string;
  donorPhone?: string;
  createdAt?: string;
}

export interface DonorOverviewData {
  role: "donor";
  stats: {
    totalRequests: number;
    pendingRequests: number;
    inProgressRequests: number;
    completedRequests: number;
    recoveryDaysRemaining: number;
    donationsCompleted: number;
  };
  activity: MonthlyActivityPoint[];
  recentRequests: DonationRequestItem[];
}

export interface BloodGroupDemandItem {
  group: string;
  open: number;
  total: number;
  fulfillmentPct: number;
}

export interface StaffOverviewData {
  role: "volunteer" | "admin";
  stats: {
    totalUsers: number;
    blockedUsers?: number;
    totalFundingBdt: number;
    totalRequests: number;
    pendingRequests: number;
    inProgressRequests: number;
    completedRequests: number;
  };
  bloodGroupDemand?: BloodGroupDemandItem[];
  activity: MonthlyActivityPoint[];
  recentRequests: DonationRequestItem[];
}

export type DashboardOverviewData = DonorOverviewData | StaffOverviewData;

export function getDashboardOverview(): Promise<DashboardOverviewData> {
  return apiFetch<DashboardOverviewData>("/api/v1/dashboard/overview");
}

export interface StaffDonorInfoInput {
  donorName: string;
  donorEmail?: string;
  donorPhone?: string;
}

export function updateDonationRequestStatus(
  id: string,
  status: "inprogress" | "done" | "canceled",
  donorInfo?: StaffDonorInfoInput
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: { status, ...donorInfo },
    }
  );
}

export function deleteDonationRequest(id: string): Promise<{ deleted: boolean }> {
  return apiFetch<{ deleted: boolean }>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}

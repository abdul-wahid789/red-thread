import { apiFetch } from "./client";
import type { DonationRequestItem, DonationStatus } from "./dashboard";

export interface CreateDonationRequestPayload {
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  unitsNeeded: number;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
}

export interface BloodGroupSummaryItem {
  group: string;
  open: number;
  urgent: boolean;
  leastTimeHospital: string | null;
  nearestDate: string | null;
  nearestTime: string | null;
  nearestRequestId: string | null;
}

export interface PublicDemandSummary {
  totalOpenRequests: number;
  groups: BloodGroupSummaryItem[];
}

export function getPublicDemandSummary(): Promise<PublicDemandSummary> {
  return apiFetch<PublicDemandSummary>("/api/v1/donation-requests/summary", {
    auth: false,
  });
}

export interface PaginatedDonationRequests {
  items: DonationRequestItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PublicPendingRequest {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: DonationStatus;
}

export interface PublicPendingRequestsResponse {
  items: PublicPendingRequest[];
  total: number;
  activeDistricts: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function getPublicPendingRequests(params: {
  bloodGroup?: string;
  page?: number;
  limit?: number;
}): Promise<PublicPendingRequestsResponse> {
  const search = new URLSearchParams();
  if (params.bloodGroup && params.bloodGroup !== "all") {
    search.set("bloodGroup", params.bloodGroup);
  }
  if (params.page) {
    search.set("page", String(params.page));
  }
  if (params.limit) {
    search.set("limit", String(params.limit));
  }

  const query = search.toString();
  return apiFetch<PublicPendingRequestsResponse>(
    `/api/v1/donation-requests${query ? `?${query}` : ""}`,
    { auth: false }
  );
}

export function getAllDonationRequests(params: {
  status?: DonationStatus | "all";
  page?: number;
  limit?: number;
}): Promise<PaginatedDonationRequests> {
  const search = new URLSearchParams();
  if (params.status && params.status !== "all") {
    search.set("status", params.status);
  }
  if (params.page) {
    search.set("page", String(params.page));
  }
  if (params.limit) {
    search.set("limit", String(params.limit));
  }

  const query = search.toString();
  return apiFetch<PaginatedDonationRequests>(
    `/api/v1/donation-requests/all${query ? `?${query}` : ""}`
  );
}

export function getMyDonationRequests(params: {
  status?: DonationStatus | "all";
  page?: number;
  limit?: number;
}): Promise<PaginatedDonationRequests> {
  const search = new URLSearchParams();
  if (params.status && params.status !== "all") {
    search.set("status", params.status);
  }
  if (params.page) {
    search.set("page", String(params.page));
  }
  if (params.limit) {
    search.set("limit", String(params.limit));
  }

  const query = search.toString();
  return apiFetch<PaginatedDonationRequests>(
    `/api/v1/donation-requests/my${query ? `?${query}` : ""}`
  );
}

export function getDonationRequestById(
  id: string
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}`
  );
}

export function createDonationRequest(
  payload: CreateDonationRequestPayload
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>("/api/v1/donation-requests", {
    method: "POST",
    body: payload,
  });
}

export function updateDonationRequest(
  id: string,
  payload: CreateDonationRequestPayload
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload,
    }
  );
}

export interface DonateToRequestPayload {
  donorPhone?: string;
}

export function donateToRequest(
  id: string,
  payload?: DonateToRequestPayload
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}/donate`,
    {
      method: "POST",
      body: payload,
    }
  );
}

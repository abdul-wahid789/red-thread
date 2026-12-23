import { apiFetch } from "./client";
import type { DonationRequestItem, DonationStatus } from "./dashboard";

export interface CreateDonationRequestPayload {
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
}

export interface PaginatedDonationRequests {
  items: DonationRequestItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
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

export function donateToRequest(id: string): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>(
    `/api/v1/donation-requests/${encodeURIComponent(id)}/donate`,
    {
      method: "POST",
    }
  );
}

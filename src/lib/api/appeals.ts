import { apiFetch } from "./client";

export type AppealStatus = "pending" | "approved" | "rejected";

export interface UnblockAppeal {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userBloodGroup: string;
  userDistrict: string;
  reason: string;
  explanation: string;
  status: AppealStatus;
  adminNote: string;
  reviewedByName: string;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedAppeals {
  items: UnblockAppeal[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  counts: {
    all: number;
    pending: number;
    approved: number;
    rejected: number;
  };
}

export function submitUnblockAppeal(payload: {
  reason: string;
  explanation: string;
}): Promise<UnblockAppeal> {
  return apiFetch<UnblockAppeal>("/api/v1/appeals", {
    method: "POST",
    body: payload,
  });
}

export function getMyUnblockAppeal(): Promise<UnblockAppeal | null> {
  return apiFetch<UnblockAppeal | null>("/api/v1/appeals/me");
}

export function listUnblockAppeals(params: {
  status?: AppealStatus | "all";
  q?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedAppeals> {
  const search = new URLSearchParams();
  if (params.status && params.status !== "all") {
    search.set("status", params.status);
  }
  if (params.q?.trim()) {
    search.set("q", params.q.trim());
  }
  if (params.page) {
    search.set("page", String(params.page));
  }
  if (params.limit) {
    search.set("limit", String(params.limit));
  }

  const query = search.toString();
  return apiFetch<PaginatedAppeals>(
    `/api/v1/appeals${query ? `?${query}` : ""}`
  );
}

export function reviewUnblockAppeal(
  id: string,
  payload: { decision: "approve" | "reject"; adminNote?: string }
): Promise<UnblockAppeal> {
  return apiFetch<UnblockAppeal>(`/api/v1/appeals/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: payload,
  });
}

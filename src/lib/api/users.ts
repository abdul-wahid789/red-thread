import { apiFetch } from "./client";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  status: string;
}

export interface UpdateProfilePayload {
  name: string;
  image?: string;
  phone?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

export interface PaginatedUsers {
  items: UserProfile[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  counts: {
    all: number;
    active: number;
    blocked: number;
  };
}

export function listAllUsers(params: {
  status?: "active" | "blocked" | "all";
  q?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedUsers> {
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
  return apiFetch<PaginatedUsers>(`/api/v1/users${query ? `?${query}` : ""}`);
}

export function updateUserStatus(
  id: string,
  status: "active" | "blocked"
): Promise<UserProfile> {
  return apiFetch<UserProfile>(
    `/api/v1/users/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: { status },
    }
  );
}

export interface AdminUpdateUserPayload {
  name?: string;
  bloodGroup?: string;
  district?: string;
  upazila?: string;
  role?: "donor" | "volunteer" | "admin";
  status?: "active" | "blocked";
}

export function updateUserRole(
  id: string,
  role: "donor" | "volunteer" | "admin"
): Promise<UserProfile> {
  return apiFetch<UserProfile>(
    `/api/v1/users/${encodeURIComponent(id)}/role`,
    {
      method: "PATCH",
      body: { role },
    }
  );
}

export function updateUserByAdmin(
  id: string,
  payload: AdminUpdateUserPayload
): Promise<UserProfile> {
  return apiFetch<UserProfile>(`/api/v1/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: payload,
  });
}

export function getMyProfile(): Promise<UserProfile> {
  return apiFetch<UserProfile>("/api/v1/users/me");
}

export function updateMyProfile(
  payload: UpdateProfilePayload
): Promise<UserProfile> {
  return apiFetch<UserProfile>("/api/v1/users/me", {
    method: "PATCH",
    body: payload,
  });
}

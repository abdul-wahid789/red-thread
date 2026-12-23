import { apiFetch } from "./client";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  image: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  status: string;
}

export interface UpdateProfilePayload {
  name: string;
  image?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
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

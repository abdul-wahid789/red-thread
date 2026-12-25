import { apiFetch } from "./client";

export interface FeedbackItem {
  _id: string;
  userId?: string;
  userName: string;
  userEmail?: string;
  userRole: "donor" | "volunteer";
  rating: number;
  relatedRequestId?: string;
  relatedRequestLabel?: string;
  title: string;
  message: string;
  createdAt: string;
}

export interface CreateFeedbackPayload {
  rating: number;
  relatedRequestId?: string;
  title: string;
  message: string;
}

export function getPublicFeedback(limit = 6): Promise<FeedbackItem[]> {
  return apiFetch<FeedbackItem[]>(`/api/v1/feedback?limit=${limit}`, {
    auth: false,
  });
}

export function getMyFeedback(): Promise<FeedbackItem[]> {
  return apiFetch<FeedbackItem[]>("/api/v1/feedback/mine");
}

export function getAllFeedback(): Promise<FeedbackItem[]> {
  return apiFetch<FeedbackItem[]>("/api/v1/feedback/all");
}

export function createFeedback(
  payload: CreateFeedbackPayload
): Promise<FeedbackItem> {
  return apiFetch<FeedbackItem>("/api/v1/feedback", {
    method: "POST",
    body: payload,
  });
}

export function deleteFeedback(id: string): Promise<{ deleted: boolean }> {
  return apiFetch<{ deleted: boolean }>(
    `/api/v1/feedback/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}

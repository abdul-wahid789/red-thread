import { apiFetch } from "@/lib/api/client";

export interface SendContactMessagePayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SendContactMessageResponse {
  id: string;
}

export function sendContactMessage(
  payload: SendContactMessagePayload
): Promise<SendContactMessageResponse> {
  return apiFetch<SendContactMessageResponse>("/api/v1/contact", {
    method: "POST",
    auth: false,
    body: payload,
  });
}

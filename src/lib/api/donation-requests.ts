import { apiFetch } from "./client";
import type { DonationRequestItem } from "./dashboard";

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

export function createDonationRequest(
  payload: CreateDonationRequestPayload
): Promise<DonationRequestItem> {
  return apiFetch<DonationRequestItem>("/api/v1/donation-requests", {
    method: "POST",
    body: payload,
  });
}

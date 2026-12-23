import { apiFetch } from "./client";

export interface FundRecord {
  _id: string;
  sessionId: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: "BDT";
  status: "paid";
  createdAt: string;
}

export interface FundingListResponse {
  items: FundRecord[];
  totalFundingBdt: number;
}

export function getFundingList(): Promise<FundingListResponse> {
  return apiFetch<FundingListResponse>("/api/v1/funding");
}

export function createFundingCheckout(amount: number): Promise<{ url: string }> {
  return apiFetch<{ url: string }>("/api/v1/funding/checkout", {
    method: "POST",
    body: { amount },
  });
}

export function verifyFundingSession(sessionId: string): Promise<FundRecord> {
  return apiFetch<FundRecord>("/api/v1/funding/verify", {
    method: "POST",
    body: { sessionId },
  });
}

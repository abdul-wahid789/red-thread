import { apiFetch } from "./client";

export interface PublicDonor {
  id: string;
  name: string;
  image: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  phone: string;
}

export function searchPublicDonors(params: {
  bloodGroup?: string;
  district?: string;
  upazila?: string;
  all?: boolean;
}): Promise<PublicDonor[]> {
  const search = new URLSearchParams();
  if (params.bloodGroup) search.set("bloodGroup", params.bloodGroup);
  if (params.district) search.set("district", params.district);
  if (params.upazila) search.set("upazila", params.upazila);
  if (params.all) search.set("all", "true");

  const query = search.toString();
  return apiFetch<PublicDonor[]>(
    `/api/v1/donors/search${query ? `?${query}` : ""}`,
    { auth: false }
  );
}

export interface DonorHistoryItem {
  id: string;
  recipientName: string;
  hospitalName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: string;
}

export interface DonorProfileDetails {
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
  memberSince: string | null;
  stats: {
    totalDonations: number;
    inProgressCount: number;
    lastDonatedDate: string | null;
    daysSinceLastDonation: number | null;
    cooldownDays: number;
    isEligible: boolean;
    daysUntilEligible: number;
  };
  history: DonorHistoryItem[];
}

export function getDonorProfileDetails(params: {
  id?: string;
  email?: string;
}): Promise<DonorProfileDetails> {
  const search = new URLSearchParams();
  if (params.id) search.set("id", params.id);
  if (params.email) search.set("email", params.email);
  return apiFetch<DonorProfileDetails>(
    `/api/v1/donors/profile?${search.toString()}`
  );
}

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

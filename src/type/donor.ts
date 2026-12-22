import type { BloodGroup } from "./donationRequest";

export interface IDonor {
  _id?: string;
  name: string;
  email?: string;
  phone?: string;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  status?: string;
  lastDonationDate?: string | Date;
}

export interface DonorSearchQuery {
  bloodGroup?: BloodGroup;
  district?: string;
  upazila?: string;
}

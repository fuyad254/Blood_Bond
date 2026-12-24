export type IDonationStatus = "pending" | "inprogress" | "done" | "canceled";

export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";

export interface IDonation {
  _id?: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string; 
  donationTime: string; 
  requestMessage: string;
  status: IDonationStatus; 
  donorName: string ;
  donorEmail: string ;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface IPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IPaginatedDonations {
  data: IDonation[];
  meta: IPaginationMeta;
}
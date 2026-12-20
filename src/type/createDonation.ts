import { BloodGroup, IDonationStatus } from "./donationRequest";

export interface IDonation {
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
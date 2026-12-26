'use server'

import { IDonation } from "@/type/createDonation";
import {
  IDonation as IDonationRequest,
  IPaginatedDonations,
} from "@/type/donationRequest";
import { authProtect } from "./authProtect/action";
import { IUpdateData } from "@/component/dashboardReleted/requestDetailsCard";

const url= process.env.BACKEND_URL ||  "http://localhost:5000"

//create a donation request
export const createDonation= async(data:IDonation)=>{
    const response = await authProtect(`${url}/api/v1/donation/request`, "POST", data);
    return response.json();
}

//create payment 
export const createFunding= async(data:{sessionId:string})=>{
    const response = await authProtect(`${url}/api/v1/funding/new`, "POST", data);
    return response.json();
}

//get pending donation request on public page
export const getDonationOnPublic= async(): Promise<IDonationRequest[]>=>{
    const response = await authProtect(`${url}/api/v1/donation/request/pending`, "GET");
    const payload: unknown = await response.json();

    if (Array.isArray(payload)) {
        return payload as IDonationRequest[];
    }

    if (payload && typeof payload === "object") {
        const record = payload as Record<string, unknown>;
        const nested = record.data ?? record.donations ?? record.requests;

        if (Array.isArray(nested)) {
            return nested as IDonationRequest[];
        }
    }

    return [];
}

//update donation status after donat a request
export const updateDonationStatusToDonatRequest= async(id:string|undefined, UpdateData:{donorName: string, donorEmail:string, status:string})=>{
    const response = await authProtect(`${url}/api/v1/donation/update/${id}`, "PATCH", UpdateData);
    return response.json();
}

//get all user on admin dashboard
export const getAllUser= async(page=1, limit=15)=>{
    const response = await authProtect(`${url}/api/v1/user?page=${page}&limit=${limit}`, "GET");
    return response.json();
}

//get funding data
export const getFundingData= async()=>{
    const response = await authProtect(`${url}/api/v1/funding`, "GET");
    return response.json();
}

//get donor created recent request
export const getDonorRecestRequest= async(email: string | undefined)=>{
    const response = await authProtect(`${url}/api/v1/donation/user/recent/${email}`, "GET");
    return response.json();
}

//get doror recent request for admin or volunteer
export const getRecestRequest= async()=>{
    const response = await authProtect(`${url}/api/v1/donation/recent/`, "GET");
    return response.json();
}

//get total donor count
export const getTotalDonorCount= async()=>{
    const response = await authProtect(`${url}/api/v1/user/donor/count`, "GET");
    return response.json();
}

//get total donation request count
export const getTotalDonationRequestCount= async()=>{
    const response = await authProtect(`${url}/api/v1/donation/count`, "GET");
    return response.json();
}

//get total donation request count
export const getTotalFundingAmount= async()=>{
    const response = await authProtect(`${url}/api/v1/funding/total`, "GET");
    return response.json();
}

//get donor won created donation request
export const getDonorCreatedRequest= async(email:string|undefined, page=1, limit=15): Promise<IPaginatedDonations>=>{
    const response = await authProtect(`${url}/api/v1/donation/user/${email}?page=${page}&limit=${limit}`, "GET");
    return response.json();
}

//update user role or status on admin dashboard
export const UpdateUser= async(id:string|undefined, UpdateData: { status: string } | { role: string })=>{
    const response = await authProtect(`${url}/api/v1/user/role/status/${id}`, "PATCH", UpdateData);
    return response.json();
}

//edit for a donation request
export const editDonationRequestData= async(id:string|undefined, UpdateData:IUpdateData)=>{
    const response = await authProtect(`${url}/api/v1/donation/update/${id}`, "PATCH", UpdateData);
    return response.json();
}

//get all donation request on admin dashboard
export const getAllRequest= async(page=1, limit=15): Promise<IPaginatedDonations>=>{
    const response = await authProtect(`${url}/api/v1/donation/all/request?page=${page}&limit=${limit}`, "GET");
    return response.json();
}

//update donation request status
export const updateDonationReuestStatus= async(id:string|undefined, UpdateData: { status: string })=>{
    const response = await authProtect(`${url}/api/v1/donation/update/status/${id}`, "PATCH", UpdateData);
    return response.json();
}

//delete donation request
export const deleteDonation= async(id:string|undefined)=>{
    const response = await authProtect(`${url}/api/v1/donation/delete/${id}`, "DELETE");
    return response.json();
}

//search donors by blood group and location
// Placeholder until the donor data/endpoint is ready.
export const getDonorsBySearch = async (query: string): Promise<IDonationRequest[]> => {
    const response = await authProtect(`${url}/api/v1/donation/request/pending?${query}`, "GET");
    const payload: unknown = await response.json();

    if (Array.isArray(payload)) {
        return payload as IDonationRequest[];
    }

    if (payload && typeof payload === "object") {
        const record = payload as Record<string, unknown>;
        const nested = record.data ?? record.donations ?? record.requests;

        if (Array.isArray(nested)) {
            return nested as IDonationRequest[];
        }
    }

    return [];
}

// Chat message type used by the chat widget.
export type ChatHistoryItem = {
    role: "user" | "assistant";
    content: string;
};

// Send a chat message to the backend AI/chat endpoint.
// NOTE: Update the endpoint path and response field to match your real backend.
// The widget expects a plain-text reply (string) from the backend.
export const sendChatMessage = async (payload: {
    message: string;
    history?: ChatHistoryItem[];
    previousInteractionId?: string | null;
}): Promise<{
    reply: string;
    interactionId: string | null;
}> => {
    // authProtect keeps the same auth/redirect behavior used by other API calls.
    const response = await authProtect(`${url}/api/v1/chatbot`, "POST", payload);
    const data: unknown = await response.json();
    // Normalize common response shapes so the frontend has one stable contract.
    if (typeof data === "string") {
        return { reply: data, interactionId: null };
    }

    if (data && typeof data === "object") {
        const record = data as Record<string, unknown>;
        const reply =
            (typeof record.reply === "string" && record.reply) ||
            (typeof record.message === "string" && record.message) ||
            (typeof record.answer === "string" && record.answer) ||
            (typeof record.text === "string" && record.text) ||
            // Some APIs nest the payload under `data`.
            (typeof (record.data as Record<string, unknown> | undefined)?.reply === "string" &&
                ((record.data as Record<string, unknown>).reply as string)) ||
            (typeof (record.data as Record<string, unknown> | undefined)?.message === "string" &&
                ((record.data as Record<string, unknown>).message as string)) ||
            "";
            const interactionId = typeof record.interactionId === "string" ? record.interactionId : null;

        return { reply, interactionId };
    }

    return { reply: "",interactionId: null };
}
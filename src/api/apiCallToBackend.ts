'use server'

import { IDonation } from "@/type/createDonation";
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

//get all user on admin dashboard
export const getAllUser= async()=>{
    const response = await authProtect(`${url}/api/v1/user`, "GET");
    return response.json();
}

//get funding data
export const getFundingData= async()=>{
    const response = await authProtect(`${url}/api/v1/funding`, "GET");
    return response.json();
}


//get donor won created donation request
export const getDonorCreatedRequest= async(email:string|undefined)=>{
    const response = await authProtect(`${url}/api/v1/donation/user/${email}`, "GET");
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
export const getAllRequest= async()=>{
    const response = await authProtect(`${url}/api/v1/donation/all/request`, "GET");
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
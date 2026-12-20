'use server'

import { authProtect } from "./authProtect/action";

const url= process.env.BACKEND_URL ||  "http://localhost:5000"

//get all user on admin dashboard
export const getAllUser= async()=>{
    const response = await authProtect(`${url}/api/v1/user`, "GET");
    return response.json();
}

//update user role or status on admin dashboard
export const UpdateUser= async(id:string|undefined, UpdateData: { status: string } | { role: string })=>{
    const response = await authProtect(`${url}/api/v1/user/role/status/${id}`, "PATCH", UpdateData);
    return response.json();
}
'use server'

import { authProtect } from "./authProtect/action";

const url= process.env.BACKEND_URL ||  "http://localhost:5000"

export const getAllUser= async()=>{
    const response = await authProtect(`${url}/api/v1/user`, "GET");
    return response.json();
}
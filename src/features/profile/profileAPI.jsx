 
import api from '../../taskAPI/taskmngt';

export const fetchProfileAPI=async()=>{
    const response=await api.get("/profiles");
    return response.data;
}

export const addProfileAPI=async(data)=>{
    console.log("API sending:", data);
    const response=await api.post("/profiles",data);
    console.log("API response:", response.data);
    return response.data;
}

export const updateProfileAPI=async(id,data) => {
    const response=await api.push("/profile",id, data);
    return response.data;    
}

export const deleteProfileAPI=async(id)=>{
     await api.delete("/profiles",id);
     return id;
}
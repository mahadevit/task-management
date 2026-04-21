import api from '../../taskAPI/taskmngt'

export const fetchProjectsAPI=async()=>{
    const response=await api.get("/projects");
    return response.data;
}

export const addProjectsAPI= async(data)=>{
    console.log("API sending:", data);
    const response= await api.post("/projects", data);
    console.log("API response:", response.data);
    return response.data;
}

export const updateProjectsAPI=async(projectId, updatedProject)=>{
    const response= await api.put(`/projects/${projectId}`,updatedProject);
    return response.data;
}
export const deleteProjectsAPI=async (projectId) => {
    await api.delete(`/projects/${projectId}`);
    return projectId;
    
}
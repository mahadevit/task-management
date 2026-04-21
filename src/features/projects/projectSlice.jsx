/* eslint-disable no-undef */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {fetchProjectsAPI, addProjectsAPI, 
    updateProjectsAPI,deleteProjectsAPI} from '../projects/projectAPI';

export const fetchProjects=createAsyncThunk("projects/fetchProjects", async()=>{
    return await fetchProjectsAPI();
}) ;

export const addProjects=createAsyncThunk("projects/addProjects", async(data)=>{
     console.log("Thunk received:", data);
    return await addProjectsAPI(data);
})
 

export const updateProjects=createAsyncThunk("projects/updateProjects", 
    async({projectId,updatedProjects})=>{
    return await updateProjectsAPI(projectId,updatedProjects)
})
export const deleteProjects=createAsyncThunk("projects/deleteProjects", async(projectId)=>{
    return await deleteProjectsAPI(projectId)
})

// import React from 'react'
 

const projectSlice = createSlice({
    name:"projects",
    initialState:{
        projectList:[],
        loading:false,
        error:null,
        editProject:null
    },
    reducers:{
         setEditProject: (state, action) => {
      state.editProject = action.payload;
    },
    clearEditProjects: (state) => {
      state.editProject = null;
    }, 
    },
    extraReducers:(builder)=>{
        builder
        //fetch
        .addCase(fetchProjects.pending, (state)=>{
            state.loading=true;
        })
        .addCase(fetchProjects.fulfilled,(state,action)=>{
            state.loading=false,
            state.projectList=action.payload;
        })
        .addCase(fetchProjects.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message
        })

        //add  project
        .addCase(addProjects.pending,(state)=>{
            state.loading=true;
        })
        .addCase(addProjects.fulfilled,(state,action)=>{
            state.loading=false,
            state.projectList.push(action.payload)
       
        })


        .addCase(addProjects.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message;
        })
        
        //update
        .addCase(updateProjects.pending,(state)=>{
            state.loading=true;            
        })
        .addCase(updateProjects.fulfilled,(state,action)=>{
            state.loading=false,
           state.projectList=state.projectList.map((project)=>
            String(project.id)===String(action.payload.id)
           ?action.payload
           :project            
         )
          state.editProject=null; 
          
        })
        .addCase(updateProjects.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message
        })

        //delete
              .addCase(deleteProjects.pending,(state)=>{
                state.loading=true;
                state.error=null;
              })
              .addCase(deleteProjects.fulfilled, (state, action) => {
                state.loading=false;
                state.projectList = state.projectList.filter(
                    (project) => String(project.id) !== String(action.payload));
              })
              .addCase(deleteProjects.rejected,(state,action)=>{
                state.loading=false;
                state.error=action.error.message;
              });
    }


})  
export const{setEditProject,clearEditProjects}=projectSlice.actions;
export default projectSlice.reducer;

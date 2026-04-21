/* eslint-disable no-undef */
import React, {  useEffect, useState } from 'react'
import { addProjects, clearEditProjects, fetchProjects, updateProjects } from '../features/projects/projectSlice'
import DatePicker from "react-datepicker";
import 'react-datepicker/dist/react-datepicker.css'
import { useDispatch, useSelector } from 'react-redux'; 
import {generateId}   from "../utils/idGenerator";
import { formatDate, parseDate} from '../utils/dateFormatter';
import Projecttable from '../features/projects/ProjectTable'

const Projects = () => {

    const dispatch=useDispatch();
    const { projectList, editProject, loading, error} = useSelector((state) => state.projects); // redux state
    const[formData,setFormData]=useState({
        projectname:"",
        task:"",
        clientname:"",
        startdate:null,
        enddate:null,
        status:""
    })
    useEffect(()=>{
      dispatch(fetchProjects())
    },[dispatch])
   
    useEffect(()=>{
      if(editProject){
        setFormData({
          projectname:editProject.projectname || "",
          task:editProject.task || "",
          clientname:editProject.clientname || "",
          startdate:parseDate(editProject.startdate),
          enddate:parseDate(editProject.enddate),
          status:editProject.status || ""
        })
      }
    },[editProject]);

    const handleChange=(e)=>{
        const{name,value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        })
        
    ) }
  
    const resetForm=()=>{
       setFormData({
          projectname: "",
          task: "", 
          clientname: "",
          startdate:null,
          enddate:null,
          status:""
        });
        dispatch(clearEditProjects());
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        if(!formData.clientname||!formData.projectname||!formData.task||
            !formData.startdate||!formData.enddate||!formData.status){
            alert("All fields are required");
            return;
        }
       

        const payload={
            id:editProject
            ? editProject.id
            :generateId("project", projectList),
            ...formData,
            startdate:formatDate(formData.startdate),
            enddate:formatDate(formData.enddate),
        }
        try{
          if(editProject){
            await dispatch(updateProjects({
              projectId:editProject.id, 
              updatedProjects: payload,
            })).unwrap();
            alert("Project Updated");
          }else{
            await dispatch(addProjects(payload)).unwrap();
            alert("Project added");
          }
          resetForm();
        }catch(error){
          console.log(error);
          alert("Something went wrong");
        }
          
        

    }

  return (
     <div style={{ padding: "20px" }}>
          <h2>{editProject ? "Update Project" :"Add Projects"}</h2>
            {/* Loading / Error */}
      {loading && <p>Saving...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
                 <div className="row">
                    <div className='col-md-3 captionDiv'>
                      <span className="required">*</span>
                       <label className='lblName'>Client Name: </label>  
                       <input type="text" name="clientname" className='s-textbox' value={formData.clientname} 
                       onChange={handleChange}/>
                   </div>   
                     <div className='col-md-3 captionDiv'>
                      <span className="required">*</span>
                       <label className='lblName'>Project Name: </label>  
                       <input type="text" name="projectname" className='s-textbox' value={formData.projectname}
                        onChange={handleChange}/>
                   </div>                    
                    <div className='col-md-3 captionDiv'>
                     <span className="required">*</span>
                     <label className='lblName'>Tasks: </label><br/>   
                     <input  type="text"  className="s-textbox"  name="task"  placeholder="" 
                     value={formData.task}  onChange={handleChange} />
                   </div>
                      <div className='col-md-3 captionDiv'>
                     <span className="required">*</span>
                     <label className='lblName'>Status: </label><br/>   
                       <select
                         name="status"
                         value={formData.status}
                         onChange={handleChange}>
                         <option value="">Select Status</option>
                         <option value="active">Active</option> 
                         <option value="completed">Completed</option>
                       </select> 
                   </div>   
                </div>
                  <div className="row">
                    
                  <div className='col-md-3 captionDiv'>
                     <span className="required">*</span>
                     <label className='lblName'>Start Date: </label><br/> 
                     <DatePicker id="startDate" 
                         selected={
                              formData.startdate
                                           ? new Date( formData.startdate)
                                           : null
                                       }
                                       onChange={(date) => {
                                         setFormData({
                                           ...formData,
                                           startdate: date
                                         });
                                       }}
                                       dateFormat="dd/MM/yyyy"
                                       showYearDropdown
                                       showMonthDropdown
                                       dropdownMode="select"
                                       shouldCloseOnSelect
                                       className="s-textbox datepicker"
                                       placeholderText="Select Date"
                                     />  
                   </div>    
                   <div className='col-md-3 captionDiv'>
                     <span className="required">*</span>
                     <label className='lblName'>End Date: </label><br/> 
                     <DatePicker id="endDate" 
                         selected={
                              formData.enddate
                                           ? new Date( formData.enddate)
                                           : null
                                       }
                                       onChange={(date) => {
                                         setFormData({
                                           ...formData,
                                           enddate: date
                                         });
                                       }}
                                       dateFormat="dd/MM/yyyy"
                                       showYearDropdown
                                       showMonthDropdown
                                       dropdownMode="select"
                                       shouldCloseOnSelect
                                       className="s-textbox datepicker"
                                       placeholderText="Select Date"
                                     />  
                   </div>        
                
                                
                 </div>  
                  <div className="row">
                <div className="col-md-12">
                     {/* <button type="submit" className='btn btn-primary'>Save Task</button> */}
                     <button type="submit" className='btn btn-primary'>
                        {editProject ? "Update Project" : "Save Project"}
                     </button>
                     {editProject && (
                      <button type="button" className='btn btn-secondary'
                      style={{marginLeft:"10px"}}
                      onClick={resetForm}>
                          Cancel
                      </button>
                     )}
                </div>
            </div>            
          </form>
         
          <Projecttable/>
        </div>
  )
}

export default Projects;
/* eslint-disable no-undef */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {  fetchTasks, deleteTask, updateTask} from "./TaskSlice";
import { fetchUser } from "../users/UserSlice";
import { fetchProjects } from "../projects/projectSlice";
import {  parseDate } from "../../utils/dateFormatter";
//import {generateId} from '../utils/idGenerator'
import { addNotification } from "../notifications/NotificationSlice";
import { PiDiceFourDuotone } from "react-icons/pi";
import Breadcrumbs from "../../pages/Breadcrumbs";


const TaskTable = () => {
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const location=useLocation();

  const { tasksList=[], loading, error } = useSelector((state) => state.tasks);
  const{userList=[]} =useSelector((state)=>state.users)
  const{projectList=[]} =useSelector((state)=>state.projects);  
  const{user}=useSelector((state)=>state.auth);
  const[filteredTasks, setFilteredTasks]=useState([]); 

  const selectedStatus = location.state?.status || "";
  
  

   //pagination
  const[currentPage, setCurrentPage]=useState(1);
  const itemPerPages=5;


  //fetch
  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchUser());
    dispatch(fetchProjects())
  }, [dispatch]);


  //role filter
  useEffect(()=>{
    let baseTasks =
    user?.role==="admin"
    ? tasksList
    : tasksList.filter(
      (t)=>String(t.assignedto)===String(user?.id)      
    );

    //dashboard status filter
    if(selectedStatus){
      if(selectedStatus==="overdue"){
        const today=new Date();

        baseTasks = baseTasks.filter((task)=>{
          const dueDate=task.dueDate
          ?new Date(task.dueDate.split("/").reverse().join("-"))
          :null;

          return(
            dueDate &&
            dueDate < today &&
            task.status?.toLowerCase()!=="completed"
          );
        });
      }else {
        baseTasks = baseTasks.filter(
          (t)=> String(t.status).toLowerCase()===
          String(selectedStatus).toLowerCase()
        );
      }
    }
    setFilteredTasks(baseTasks);
     
    setCurrentPage(1);
  },[tasksList,user,selectedStatus]);
  
  //helper
  const getUserName=(userId)=>{
     // eslint-disable-next-line no-unused-vars
     const user=userList.find(
      (t)=>String(t.id)===String(userId)
     );
     return user?.username|| user ?.name || "-"
  }
  const getProjectName=(projectId)=>{
        const project=projectList.find(
          (nm)=>String(nm.id)===String(projectId)
        )
        return project?.projectname||"-"
  }
 
 const handleEdit = (task) => {
  
    setFormData({
      projectId:task.projectId||"",
      title: task.title || "",
      status: task.status || "",
      assignedto: task.assignedto || "",
      assignedate:parseDate(task.assignedate),
      duedate:parseDate(task.duedate),
      projectname: task.projectname || "",
      description: task.description || "",
      priority: task.priority || "",
    });

    setEditId(task.id);
 
};

//delete
  const onDelete = async (id) => {
    dispatch(deleteTask(id)); 
  };

  //console.log("Filter data",filteredTasks);
 //pagination
  const totalPages = Math.ceil(filteredTasks?.length||0) / itemPerPages; 
  const startIndex = (currentPage - 1) * itemPerPages; 

  const currentTasks= filteredTasks.slice(
    startIndex,
    startIndex + itemPerPages
  );

 const handleStatusChange=async(task, newStatus)=>{
  try{
      const updatedTask={
        ...task,
        status:newStatus,
      };
      await dispatch(
        updateTask({id:task.id, updatedTask})
      ).unwrap();

      //if employee updates task, notify admin
      if(user?.role!=="admin"){
        await dispatch(
          addNotification({
            id:`NOTI-${Date.now()}`,
            userid:"ADM-001",
            message: `${task.task} updated to ${newStatus} by ${user.username}`,
            type:"task-status-update",
            taskId:task.id,
            isRead:false,
            createdAt:new Date().toISOString(),            
          })
        ).unwrap();
      }
      dispatch(fetchTasks());
  }catch(error){
    console.log(error);
    alert("Failed to update task status")
  }
 }
  
 const getStatusBadge=(status)=>{
    const s=status?.toLowerCase();

    if(s==="pending"){
      return <span className="badge badge-pending">Pending</span>
    }
    if(s==="in-progress"){
      return <span className="badge badge-progess">In Progress</span>
    }
    if(s==="completed"){
      return <span className="badge badge-completed">Completed</span>
    }
    return <span className="badge badge-overdue">Overdue</span>
 }
  return (
    <div style={{ padding: "20px" }}>
       
       <h2>
  {selectedStatus
    ? `${selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)} Tasks`
    : user?.role === "admin"
    ? "Tasks Management"
    : "My Tasks"}
</h2> 

      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <table className="table-modern">
        <thead>
          <tr>
            <th>Sr ID</th>
            <th>Task ID</th>
            <th>Project ID</th>
            <th>Project Name</th>
            <th>Task </th>
            <th>Description</th>
            <th>Priority</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Assign Date</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentTasks.length> 0 ?(
            currentTasks.map((task,index)=>(
                <tr key={task.id}>
                <td>{startIndex + index +1}</td>
                <td>{task.id || "-"}</td>               
                <td>{task.projectId}</td>
                <td>{task.projectname}</td>
                <td>{task.task}</td>
                <td>{task.description}</td>
                <td>{task.priority}</td>
                <td>{getUserName(task.assignedto)}</td>
                <td>{user?.role==="admin"?(
                  getStatusBadge(task.status)
                ):(
                  <select value={task.status} onChange={(e)=>handleStatusChange(task,e.target.value)}>
                    <option value="pending">Pending</option>
                    <option value="in-progess">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                )}</td>
                <td> {task.assignedate||""} </td>
                <td> {task.duedate|| ""} </td>
                <td>
                  <button type="button" onClick={() => navigate("/addtask",{state: {task}})} className="btn btn-primary editBtn">
                     <i class="fa fa-pencil" aria-hidden="true"></i>
                  </button>
                  {/* <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    style={{ marginLeft: "10px" }} className="btn btn-danger deleteBtn"
                  >
                   <i class="fa fa-trash-o" aria-hidden="true"></i>
                  </button> */}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No tasks found</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="pagination" style={{ marginTop: "20px" }}>
        <button
          type="button"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {totalPages === 0 ? 0 : currentPage} of {totalPages || 1}
        </span>

        <button
          type="button"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
        </div>
    </div>
  );
};

export default TaskTable;
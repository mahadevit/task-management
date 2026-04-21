/* eslint-disable no-undef */
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { useNavigate } from "react-router-dom";
import {  fetchTasks,addTask,deleteTask,updateTask} from "../features/task/TaskSlice";
import { fetchUser } from "../features/users/UserSlice";
import { fetchProjects } from "../features/projects/projectSlice";
import { formatDate, parseDate } from "../utils/dateFormatter";
import {generateId} from '../utils/idGenerator'
import { addNotification } from "../features/notifications/NotificationSlice";

const Tasks = () => {
  const dispatch = useDispatch();
  const navigate=useNavigate();

  const { tasksList=[], loading, error } = useSelector((state) => state.tasks);
  const{userList=[]} =useSelector((state)=>state.users)
  const{projectList=[]} =useSelector((state)=>state.projects);
  const{user}=useSelector((state)=>state.auth);

//states
  const [formData, setFormData] = useState({
    task: "",
    projectId:"",
    projectname:"",
    description:"",
    priority:"",
    status: "",
    assignedto:"",
    assignedate:null,
    duedate:null,
  });
const [searchData, setSearchData] = useState({
   projectId:"",
  projectname: "",
  task: "",
  description: "",
  priority: "",
  assignedto: "",
  assignedate:null,
  duedate:null,
  status: "",
});
  const[filteredTasks, setFilteredTasks]=useState([]);
  
  const [editId, setEditId] = useState(null);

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
    const baseTasks =
    user?.role==="admin"
    ? tasksList
    : tasksList.filter(
      (t)=>String(t.assignedto)===String(user?.id)
    );
    setFilteredTasks(baseTasks);
    setCurrentPage(1);
  },[tasksList,user]);
  
  //helper
  const getUserName=(userId)=>{
     // eslint-disable-next-line no-unused-vars
     const user=userList.find(
      (t)=>String(t.id)===String(userId)
     );
     return user?.name||user?.username || "Unknow"
  } 
//form
const handleSearchChange =(e)=>{
  const{name,value}=e.target;
  if(name==="projectid"){
    const selectedProject=projectList.find(
      (project)=>String(project.id)===String(value)
    )
    setSearchData((prev)=>({
      ...prev,
      projectId:value,
      projectname:selectedProject ? selectedProject.projectname:"",     
      task:selectedProject ? selectedProject.task :"",
    }));
  }else if(name==="projectname"){
    const selectedProject=projectList.find(
      (project)=>project.projectname===value
    )
     setSearchData((prev)=>({
    ...prev,
    projectname:value,
    projectId:selectedProject ? selectedProject.id:"",
    task:selectedProject ? selectedProject.task :"",
    [name]:value,
  }));
  } else if(name==="task"){
    const selectedProject = projectList.find(
      (project)=>project.task===value
    );
    setSearchData((prev)=>({
      ...prev,
      task:value,
      projectId:selectedProject ? selectedProject.id:"",
      projectname: selectedProject ? selectedProject.projectname :"",
    }))
  }else{
    setSearchData((prev)=>({
      ...prev,
      [name]:value,
    }))
  }
  
}

//search
const handleSearch = () => {
  let baseTasks=
  user?.role==="admin"
  ? tasksList
  : tasksList.filter(
    (task)=>String(task.assignedto)===String(user?.id)
  );
  
  const result = baseTasks.filter((task) => {
    const assignedSearchDate=searchData.assignedate
    ? formatDate(searchData.assignedate)
    :"";

    const dueSearchDate=searchData.duedate
    ?formateDate(searchData.duedate)
    :"";
    return(   

       (!searchData.projectId ||
       String(task.projectId)== String(searchData.projectId)) &&       
      
        (!searchData.projectname ||
        task.projectname?.toLowerCase().includes(searchData.projectname.toLowerCase()))&&    


       (!searchData.task ||
       task.task?.toLowerCase().includes(searchData.task.toLowerCase())) &&

      (!searchData.description ||
       task.description?.toLowerCase().includes(searchData.description.toLowerCase())) &&

      
       (!searchData.priority||
       task.priority === searchData.priority) &&
      
      
       (!searchData.status ||
       task.status===searchData.status) &&

      
       (!searchData.assignedto ||
       String(task.assignedto)===String(searchData.assignedto))  &&

       (!dueSearchDate||task.duedate===dueSearchDate)
 
    )
 });
    setFilteredTasks(result);
    setCurrentPage(1);
  }
 
  const handleReset=()=>{ 
    setSearchData({
      projectId:"",
        projectname: "",
        title: "",
        description: "",
        priority: "",
        assignedto: "",
        assignedate:null,
        duedate:null,
        status: "",
    });
    const baseTasks=
    user?.role==="admin"
    ? tasksList
    :tasksList.filter(
      (task)=>String(task.assignedto)===String(user?.id)
    );
    setFilteredTasks(baseTasks); 
    setCurrentPage(1);
  };

  //submit ADD/Update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.projectId||!formData.projectname||!formData.task ||!formData.description ||!formData.priority 
      ||!formData.assignedto||!formData.assignedate||!formData.duedate|| !formData.status
     
    ) {
      alert("Please fill all fields");
      return;
    }
    try{
    if (editId) {
    
      const updatedTask = {  
          id: editId,
          task: formData.task,
          status: formData.status,
          assignedto: formData.assignedto,
          assignedate: formatDate(formData.assignedate),
          duedate: formatDate(formData.duedate),
          projectId:formData.projectId,
          projectname: formData.projectname,
          description: formData.description,
          priority: formData.priority,
            
      };

      await dispatch(updateTask({ id: editId, updatedTask })).unwrap();

      //notify employee if admin edited  task

      if(user?.role==="admin"){
        await dispatch(
          addNotification({
            id:`NOTI-${Date.now()}`,
            userid:formData.assignedto,
            message:`Task updated:${formData.task}`,
            type:"task updated",
            taskId:editId,
            isRead:false,
            createdAt:new Date().toISOString(),            
          })
        ).unwrap();
      }
     setEditId(null);
     alert("Task updated successfully");
    } else {
      const newTask = { 
          id:generateId("task", tasksList),
          task: formData.task,
          status: formData.status,
          assignedto: formData.assignedto,
          assignedate: formatDate(formData.assignedate),
          duedate: formatDate(formData.duedate),
          projectId:formData.projectId,
          projectname: formData.projectname,
          description: formData.description,
          priority: formData.priority,
      };

      const savedTask=await dispatch(addTask(newTask)).unwrap();

      //await dispatch(addTask(newTask));
      //alert("Task Added successfully")

      //notify assigned employee
      if(user?.role=="admin"){
        await dispatch(
          addNotification({
            id:`NOTI-${Date.now()}`,
            userid:formData.assignedto,
            message:`New task assigned: ${formData.task}`,
            type:"task assigned",
            taskId:savedTask.id,
            isRead:false,
            createdAt:new Date().toISOString(),
          })
        ).unwrap();
      }
      alert("Task added successfully");

    }
     
    setFormData({
        task: "",
        projectId:"",
        projectname:"",
        description:"",
        priority:"",
        status: "",
        assignedto:"",
        assignedate:null,
        duedate:null,

    });
    dispatch(fetchTasks());
  }catch(error){
    console.error(error);
    alert("something went wrong")
  }
  };

 const handleEdit = (task) => {  
    setFormData({
      task: task.task,
      status: task.status,
      assignedto: task.assignedto,
      assignedate:parseDate(task.assignedate),
      duedate:parseDate(task.duedate),
      projectId:task.projectId,
      projectname: task.projectname,
      description: task.description,
      priority: task.priority,
    });

    setEditId(task.id);
 
};

//delete
  const onDelete = async (id) => {
    dispatch(deleteTask(id)); 
  };

  //console.log("Filter data",filteredTasks);
 //pagination
  const totalPages = Math.ceil(filteredTasks?.length/ itemPerPages); 
   const startIndex = (currentPage - 1) * itemPerPages; 
  const currentTasks= useMemo(()=>{
    return filteredTasks.slice(
    startIndex, startIndex + itemPerPages);
  },[filteredTasks,startIndex]
  );

 
  return (
    <div style={{ padding: "20px" }}>
      <h2>{user?.role==="admin" ?"All Task":"My Tasks"}</h2>     
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div className="row">
            <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Project Id</label><br/>
            <select
              name="projectid" value={searchData.projectId} onChange={handleSearchChange} >
              <option value="">Select Project ID</option>
              {projectList.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.id}
                </option>
              ))}
            </select>
          </div>
           <div className='col-md-4 captionDiv'>
                  <span className="required">*</span>
                   <label className='lblName'>Project: </label> 
                  <select
                     name="projectname"
                     value={searchData.projectname}
                     onChange={handleSearchChange}                     
                   >
                     <option value="">Select Project Name</option>
                    {(projectList||[]).map((project)=>(
                      <option key={project.id} value={project.projectname}>{project.projectname}</option>
                    ))}
                   
                   </select> 
               </div>
              <div className='col-md-4 captionDiv'>
                <span className="required">*</span>
                <label className='lblName'>Task: </label><br/>  

                <select
              name="task" value={searchData.task} onChange={handleSearchChange} >
              <option value="">Select Task</option>
               {projectList.map((project)=>(
                <option key={project.id} value={project.task}>{project.task}</option>
               ))}
            </select>



              </div>
           </div>
            <div className="row"> 
              <div className='col-md-4 captionDiv'>
                 <span className="required">*</span>
                 <label className='lblName'>Description: </label><br/>   
                 <input  type="text"  className="s-textbox"  name="description"  placeholder="Assigned To" 
                 value={searchData.description}  onChange={handleSearchChange} />             
               </div>
                <div className='col-md-4 captionDiv'>
                 <span className="required">*</span>
                 <label className='lblName'>Priority: </label><br/>  
                 <select
                    className="form-select"
                    name="priority"
                    value={searchData.priority}
                    onChange={handleSearchChange}                >
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
               </select>
               </div>              
            
           <div className='col-md-4 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Assigned To: </label><br/>  
             <select className="s-dropdown" 
              name="assignedto"
                 value={searchData.assignedto}  onChange={handleSearchChange}>
                  <option value="">Select User</option>
                  {(userList||[])
                  .filter((user)=>(user.role||"").toLowerCase()!=="admin")
                  .map((user)=>(
                    <option key={user.id} value={user.id}>{user.name||user.username}</option>
                  ))
                  }
                  </select>
          
          </div>
          </div>
          <div className="row">
            <div className='col-md-4 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Status: </label><br/>   
              <select
                name="status"
                value={searchData.status}
                onChange={handleSearchChange}>
                <option value="">Select Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
        <br />
          </div>
  
         <div className='col-md-4 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Start Date: </label><br/> 
            <DatePicker id="assigneDate" 
                selected={ searchData.assignedate}
                              onChange={(date) => {
                                setSearchData({
                                  ...searchData,
                                  assignedate: date,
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
          <div className='col-md-4 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Due Date: </label><br/> 
            <DatePicker id="dueDate" 
                selected={searchData.duedate }
                              onChange={(date) => {
                                setSearchData({
                                  ...searchData,
                                  duedate: date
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
            <button type="button" 
            className="btn btn-primary mx-2"
            onClick={handleSearch} style={{marginLeft:"10px !important"}}>Search</button> 
             <button type="button" className="btn btn-primary " onClick={() => navigate("/addtask")}>
                Add Task
              </button>
            <button type="button" onClick={handleReset}
             className="btn btn-secondary mx-2">Reset</button>
            {editId&&(
               <button type="submit" className="btn btn-secondary">              
               Update Task
            </button> 
            )}
           
          </div>
        </div>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Sr No.</th>
            <th>Project Id</th>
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
                <td>{startIndex+index+1}</td>
                 <td>{task.projectId}</td>
                <td>{task.projectname}</td>
                <td>{task.task}</td>
                <td>{task.description}</td>
                <td>{task.priority}</td>
                <td>{getUserName(task.assignedto)}</td>
                <td>{task.status}</td>
                <td> {task.assignedate||""} </td>
                <td> {task.duedate|| ""} </td>
                <td>
                  <button type="button" 
                  onClick={() => navigate("/addtask",{state: {task}})} 
                  //  onClick={()=>handleEdit(task)}
                  className="btn btn-primary editBtn">
                     <i class="fa fa-pencil" aria-hidden="true"></i>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    style={{ marginLeft: "10px" }} className="btn btn-danger deleteBtn"
                  >
                   <i class="fa fa-trash-o" aria-hidden="true"></i>
                  </button>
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

export default Tasks;
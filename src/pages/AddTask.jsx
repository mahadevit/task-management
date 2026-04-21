import React, { useEffect, useInsertionEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, updateTask,fetchTasks } from "../features/task/TaskSlice";
import { fetchUser } from "../features/users/UserSlice";
import { fetchProjects } from "../features/projects/projectSlice";
import { useNavigate, useLocation } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { formatDate, parseDate } from "../utils/dateFormatter";
import { generateId } from "../utils/idGenerator";
import { Breadcrumb } from "react-bootstrap-v5";

const AddTask = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { userList = [] } = useSelector((state) => state.users);
  const { projectList = [] } = useSelector((state) => state.projects);
  const { tasksList = [] } = useSelector((state) => state.tasks);
  const{user} =useSelector((state)=>state.auth)
   
  const [formData, setFormData] = useState({
    task: "",
    projectId:"",
    projectname: "",
    description: "",
    priority: "",
    status: "",
    assignedto: "",
    assignedate: null,
    duedate: null,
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
  const editTask = location.state?.task || null;
  const [editId, setEditId] = useState(null);
  // =========================
  // LOAD DATA FOR EDIT
  // =========================

    useEffect(() => {
      dispatch(fetchTasks());
      dispatch(fetchUser());
      dispatch(fetchProjects())
    }, [dispatch]);

    useEffect(()=>{
      if(editTask){
        setFormData({
          task:editTask.task||"",
          projectId:editTask.projectId||"",
          projectname:editTask.projectname||"",
          description:editTask.description||"",
          priority:editTask.priority||"",
          status:editTask.status||"",
          assignedto:editTask.assignedto||"",
          assignedate:editTask.assignedate ? parseDate(editTask.assignedate):null,
          duedate:editTask.duedate ?parseDate(editTask.duedate):null
        })
        setEditId(editTask.id);
      }
    },[editTask])
    //role filter
    useEffect(()=>{
      const baseTasks =
      user?.role==="admin"
      ? tasksList
      : tasksList.filter(
        (t)=>String(t.assignedto)===String(user?.id)
      );
      setFilteredTasks(baseTasks);     
      
    },[tasksList,user]);

 

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === "projectId") {
    const selectedProject = projectList.find(
      (project) => String(project.id) === String(value)
    );

    setFormData((prev) => ({
      ...prev,
      projectId: value,
      projectname: selectedProject ? selectedProject.projectname : "",
      task: selectedProject ? selectedProject.task : "",
    }));
  } 
  else if (name === "projectname") {
    const selectedProject = projectList.find(
      (project) => project.projectname === value
    );

    setFormData((prev) => ({
      ...prev,
      projectname: value,
      projectId: selectedProject ? selectedProject.id : "",
      task: selectedProject ? selectedProject.task : "",
    }));
  } 
  else if (name === "task") {
    const selectedProject = projectList.find(
      (project) => project.task === value
    );

    setFormData((prev) => ({
      ...prev,
      task: value,
      projectId: selectedProject ? selectedProject.id : "",
      projectname: selectedProject ? selectedProject.projectname : "",
    }));
  } 
  else {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};
 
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

 
    
  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.projectId||
      !formData.projectname ||
      !formData.task ||
      !formData.description ||
      !formData.priority ||
      !formData.assignedto ||
      !formData.assignedate ||
      !formData.duedate ||
      !formData.status
    ) {
      alert("Please fill all fields");
      return;
    }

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
   
         await dispatch(updateTask({ id: editId, updatedTask }));
         setEditId(null);
         alert("Task updated successfully");
       } else {
         const newTask = { 
             id:generateId("TASK", tasksList),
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
   
         await dispatch(addTask(newTask));
         alert("Task Added successfully")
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
         //   dispatch(fetchTasks());

    navigate("/tasks"); // 👈 back to list
  };
 
  return (
    <div style={{ padding: "20px" }}>
  
      <h2>{editId ? "Edit Task" : "Add Task"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Project */}
           <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Project Id</label><br/>
            <select
              name="projectId" value={formData.projectId} onChange={handleChange} >
              <option value="">Select</option>
              {projectList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Project Name</label><br/>
            <select
              name="projectname"
              value={formData.projectname}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {projectList.map((p) => (
                <option key={p.projectId} value={p.projectname}>
                  {p.projectname}
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Task</label><br/>
            {/* <input type="text" name="title" className="s-textbox" value={formData.title} onChange={handleChange} /> */}
            <select name="task" value={formData.task} onChange={handleChange}>
                <option value="">Select Task</option> 
                  {projectList
                    .filter((project) =>
                      formData.projectId ? String(project.id) === String(formData.projectId) : true
                    )
                    .map((project) => (
                      <option key={project.id} value={project.task}>
                        {project.task}
                      </option>
                    ))}
            </select>     
          </div>
      </div>
        <div className="row mt-2">
          {/* Description */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Description</label><br/>
            <input
              type="text" className="s-textbox"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
      
          {/* Priority */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label  className='lblName'>Priority</label><br/>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
         
          {/* Assigned To */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label  className='lblName'>Assigned To</label><br/>
            <select
              name="assignedto"
              value={formData.assignedto}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {userList
                .filter((u) => u.role !== "admin")
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.username}
                  </option>
                ))}
            </select>
          </div>
    </div>

        <div className="row mt-2">
          {/* Start Date */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label  className='lblName'>Start Date</label><br/>
            <DatePicker
              selected={formData.assignedate}
              onChange={(date) =>
                setFormData({ ...formData, assignedate: date })
              }
              dateFormat="dd/MM/yyyy"
              className="s-textbox datepicker"
               placeholderText="Select Date"

            />
          </div>
 
          {/* Due Date */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Due Date</label><br/>
            <DatePicker
              selected={formData.duedate}
              onChange={(date) =>
                setFormData({ ...formData, duedate: date })
              }
              dateFormat="dd/MM/yyyy"
               className="s-textbox datepicker"
                              placeholderText="Select Date"

            />
          </div>

          {/* Status */}
          <div className="col-md-4 captionDiv">
             <span className="required">*</span>
            <label className='lblName'>Status</label><br/>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>pending</option>
              <option>in-progress</option>
              <option>completed</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-success mt-3">
          {editId ? "Update Task" : "Save Task"}
        </button>
      </form>
    </div>
  );
};

export default AddTask;
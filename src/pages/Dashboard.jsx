import React, { useEffect } from 'react'
 
import { fetchUser } from '../features/users/UserSlice'
import { fetchTasks } from '../features/task/TaskSlice';
import {fetchProjects} from '../features/projects/projectSlice'

import AddUsers from './AddUsers';
import Tasks from './Tasks'
import UsersTable from '../features/users/UsersTable';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import NotificationBell from "../pages/NotificationBell";
import { getOverdueTasks } from "../utils/notificationUtils";
import {useNavigate, useLocation} from 'react-router-dom'

const Dashboard = () => { 
const dispatch=useDispatch();
 
const navigate= useNavigate();
const location=useLocation();
const { userList } = useSelector((state) => state.users); 
const { tasksList = [] } = useSelector((state) => state.tasks);
const {projectList=[]}=useSelector((state)=>state.projects);
const overdueTasks = getOverdueTasks(tasksList);

  useEffect(() => {
    dispatch(fetchUser());
    dispatch(fetchTasks());
    dispatch(fetchProjects());
  }, [dispatch]);
 
 const totalUsers = userList?.length || 0;
 const totalTasks =tasksList?.length || 0;
 const pendingTasks = (tasksList || []).filter(
        (task) =>task.status?.toLowerCase()  === "pending"
      ).length;
const completedTasks=(tasksList || []).filter(
        (task)=>task.status?.toLowerCase()==="completed"
      ).length;

const inProcessTasks=(tasksList || []).filter(
        (task)=>task.status?.toLowerCase()==="in-progress"
      ).length;

const totalprojects=projectList?.length ||0;

  return (
    <div className='dashboardWrapper'>
     
       <h2>Admin Dashboard</h2>  
        
        <div className='row'>
          <div className='col-md-12 d-flex my-3'>
          <div className="card-modern card-completed col-md-4">
            <h5 className="card-title">Total Users</h5>
            <p className="card-text">{totalUsers}</p>
            <Link to="/users" className="btn btn-primary btn-success">
               View</Link>
          </div>
            <div className="card-modern card-pending col-md-4">
              
            <h5 className="card-title">Total Projects</h5>
            <p className="card-text">{totalprojects}</p>
            <Link to="/project-table" class="btn btn-primary">View</Link>
          </div>
            <div className="card-modern card-progress col-md-4">
            <h5 className="card-title">Total Task</h5>
            <p className="card-text">{totalTasks}</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/tasks-details")}
            >
              View
            </button>
          </div>
          </div>
        </div>    
        <div className='row'>
          <div className='col-md-12 d-flex'>
          <div className="card-modern card-pending col-md-4">
            <h5 className="card-title"> Pending Tasks</h5>
            <p className="card-text">{pendingTasks}</p>            
           <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/tasks-details", {
                  state: { status: "pending" },
                })
              }
            >
              View
            </button>
          </div>
            <div className="card-modern card-completed col-md-4">
              
            <h5 className="card-title">Completed Tasks</h5>
            <p className="card-text">{completedTasks}</p> 
            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/tasks-details", {
                  state: { status: "completed" },
                })
              }
            >
              View
            </button>
          </div>
            <div className="card-modern card-pending  col-md-4">
            <h5 className="card-title">In-Process Task</h5>
           <p className="card-text">{inProcessTasks}</p>
            <button
              className="btn btn-warning"
              onClick={() =>
                navigate("/tasks-details", {
                  state: { status: "in-progress" },
                })
              }
            >
              View
            </button>
          </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-md-12 d-flex my-3'>           
            <div className="card-modern card-overdue col-md-4">
            <h5 className="card-title">Overdue Task</h5>
             <p className="card-text">{overdueTasks.length>0 && (overdueTasks.length)}</p>
            <button
              className="btn btn-danger"
              onClick={() =>
                navigate("/tasks-details", {
                  state: { status: "overdue" },
                })
              }
            >
              View
            </button>
          </div>
          </div>
        </div>  
    </div>
  )
}

export default Dashboard

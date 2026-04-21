import React, { useEffect,useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from '../features/users/UserSlice'
import { useParams, Link } from "react-router-dom";
import { fetchProjects } from "../features/projects/projectSlice";
import { fetchTasks } from "../features/task/TaskSlice";
const Profile = () => {

    const dispatch = useDispatch();
    const { userList=[], loading:userLoading } = useSelector((state) => state.users);
    const { id } = useParams();
    const { user } = useSelector((state) => state.auth)
    const { projectList = [],loading:projectLoading } = useSelector((state) => state.projects);
    const { tasksList = [], loading:taskLoading } = useSelector((state) => state.tasks);

    useEffect(() => {
        if (!userList.length) {//avaiod un-necessary API calls
            dispatch(fetchUser());
        }
       if(!projectList.length){
            dispatch(fetchProjects())
       } 
       if(!tasksList.length){
            dispatch(fetchTasks())
       }       

    }, [dispatch, userList.length, projectList.length, tasksList.length]);

    //fallback to logged-in user if route param missing
    const activeId = id || user?.id;

    const selectedUser = useMemo(()=>{       
        return userList.find((user) => String(user.id) === String(activeId)) ;
    },[userList,activeId]);

    const employeeTasks=useMemo(()=>{
        if(!selectedUser) return[];
        return tasksList.filter(
            (task)=>String(task.assignedto)===String(selectedUser.id)
        );
    },[tasksList,selectedUser]);

    const employeeProjects=useMemo(()=>{
        return projectList.filter((project)=>
        employeeTasks.some(
            (task)=>String(task.projectId)===String(project.id)
        ))
    },[projectList, employeeTasks])
    //show loading
    if (userLoading || projectLoading || taskLoading) {
    return <div className="p-3">Loading profile details...</div>;
  }
    
    if(!id){    
    return (
        <div>
           
            <h2>Profile</h2>
            
            {/* case 1: Show all users; */}         
            <div className="profileWrapper">
                
                    <table className="userProfileUL px-3">
                        <thead>
                            <tr>
                                <th>User Id</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userList.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>
                                        <Link to={`/profile/${user.id}`}>{user.username}</Link>
                                    </td>
                                    <td>
                                        {user.email}
                                    </td>
                                    <td>{user.role}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
            </div>
        </div>
        );
        }
        if(!selectedUser){
            return <p className="text-center text-danger p-3">User Not Found</p>
        }
         return(
            <>
        <div className="profileWrapper">
            <div className="card shadow-sm mb-3">
                <div className="card-header bf-info text-white">
                    <h4 className="mb-0">Profile</h4>
                </div>
                <div className="card-body">
                    <ul className="userProfileUL px-3">
                        <li><label><b>User Name:</b> </label>{selectedUser.username}</li>
                        <li><label><b>Email: </b> </label>{selectedUser.email || "N/A"}</li>
                        <li><label><b>Role:</b> </label> {selectedUser.role}</li>
                    </ul>
                </div>
            </div>
             <div className="card shadow-sm mb-3">
                <div className="card-header bf-info text-white">
                    <h4 className="mb-0">Project Details</h4>
                </div>
                <div className="card-body">
                    {employeeProjects.length > 0 ?(
                        <ul className="list-group">
                            {employeeProjects.map((project)=>(
                                <>
                                <li key={project.id} className="list-group-item">
                                    <label><b>Project Id</b></label> {project.id}
                                </li>
                                <li>
                                    <label><b>Project Name</b></label> {project.projectname}
                                </li>
                                </>
                            ))}
                        </ul>
                    ):(
                        <p className="text-center">No Project Found</p>
                    )}
                </div>
            </div>



             <div className="card shadow-sm mb-3">
                <div className="card-header bf-info text-white">
                    <h4 className="mb-0">Assigned Task Details</h4>
                </div>
                <div className="card-body">
                    {employeeTasks.length > 0 ?(
                        <ul className="list-group">
                            {employeeTasks.map((task)=>(
                                <>
                                <li key={task.id} className="list-group-item">
                                    <label><b>Task Id:</b></label> {task.id}
                                </li>
                                <li>
                                    <label><b>Status:</b></label> {task.status}
                                </li>
                                <li>
                                    <label><b>Priority:</b></label> {task.priority}
                                </li>
                                </>
                            ))}
                        </ul>
                    ):(
                        <p className="text-center">No Project Found</p>
                    )}
                </div>
            </div>
            
        </div>
        
            

            </>

                    )
}

export default Profile;
import React from 'react'
import { NavLink } from 'react-router-dom' 
import { useSelector } from 'react-redux'

const Sidebar = () => {
  const{user}=useSelector((state)=>state.auth);
   

  
  return (
    <div className='sidemenu'>
       <ul className='list-unstyled'>
        {user?.role==="admin" && (
          <>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/tasks">Tasks</NavLink></li>    
          <li><NavLink to="/add-users">User</NavLink></li>  
          <li><NavLink to="/profile">Profile</NavLink></li>     
          {/* <li><NavLink to="/">View Report</NavLink></li> 
          <li><NavLink to="/">Logout</NavLink></li> */}
          
          </>
        )}
        {user?.role==="employee"&&(
          <>         
            <li><NavLink to={`/profile/${user.id}`}>Profile</NavLink></li> 
            <li><NavLink to={`/tasks-details`}>Tasks</NavLink></li>  
          </> 
        )}
          
        </ul>
    </div>
  )
}

export default Sidebar

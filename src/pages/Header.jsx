import React, {  useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BsPersonFill } from 'react-icons/bs'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../features/auth/AuthSlice'

import { useDispatch,useSelector } from 'react-redux'
import NotificationBell from "../pages/NotificationBell";

const Header = () => {
  const[loginToggle,setToggle]=useState(false);
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const{user} =useSelector((state)=>state.auth);


  const handleChange=()=>{
    setToggle(prev=>!prev)
  }

  const handleLogOut=()=>{
    dispatch(logoutUser());
    navigate("/");
  }
 
  return (
    <header>
      <nav className="navbar">   
        <a className="navbar-brand" href="/">Task Manager</a>     
        <div className='rightHeader'>
          {/* <form className="form-inline">
            <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
          </form> */}
          <NotificationBell/>
          <div className='toggle-btn rounded-circle' onClick={handleChange}>
            <BsPersonFill />  
            { loginToggle && (
            <div className='toggle-wrap'>
              {user?(
               <ul>
                  <li>
                    <label><b>Welcome:</b></label>{user.username}</li>
                  <li><label><b>Role:</b></label>{user.role}</li>
                </ul>
                ):(<p>No User Looged in</p>)
              }
              <div className='col-md-12 text-center'>
              <button onClick={handleLogOut} className='btn btn-secondary'>LogOut</button>
              </div>
            </div>
            )}          
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header

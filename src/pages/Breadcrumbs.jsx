/* eslint-disable no-undef */
import React from 'react'
import {Link, useLocation} from "react-router-dom"

const routeNameMap={
    dashboard:"Dashboard",
    users:"Users",
    "add-user":"Add User",
    "tasks-details" : "Task Management",
    addtask: "Add Task",
    notifications:"Notifications",
    "project-table":"Project Management",
}
const Breadcrumbs = ({extraLabel=""}) => {
    const location=useLocation();
    const pathnames=location.pathname.split("/").filter((x)=>x);

    const formateName=(name)=>{
        return name.replace(/-/g,"")
        .replace(/\b\b/g,(char)=>char.toUpperCase());
    };
  return (
    <nav aria-label='breadscrumb' style={{marginBottom:"20px"}}>
      <ol className='breadscrumb'>
            <li className='breadscrumb-item'>
                <Link to="/dashboard">Dashboard</Link>
            </li>
            {pathnames.map((value,index)=>{
                    const to="/" + pathnames.slice(0,index + 1).join("/");
                    const isLast = index === pathnames.length - 1;

                    const label= routeNameMap[value] || value;
                    return(
                        <li key={to} className={`breadscrumb-item ${isLast && !extraLabel ? "active" :""}`}
                        aria-current={isLast && !extraLabel ? "page": undefined}>
                                {isLast && !extraLabel ? (
                                  label
                                ):(
                                       <> <Link to={to}>{label}</Link> </>
                                    )
                                }
                        </li>
                    );
                })}
                {extraLabel && (
                    <li className='breadscrumb-item active' aria-current="page">{extraLabel}</li>
                )}
      </ol>
    </nav>
  )
}

export default Breadcrumbs

import React, { useEffect, useState } from "react";
import{FaBell} from "react-icons/fa";
import { getOverdueTasks } from "../utils/notificationUtils";
import { useDispatch, useSelector } from "react-redux";
import { formatDate } from "../utils/dateFormatter";
import { fetchNotifications } from "../features/notifications/NotificationSlice";
import {Link} from 'react-router-dom'

const NotificationBell = () => {
  const dispatch=useDispatch();
  const {notificationList} =useSelector((state)=>state.notifications);
  const [showDropdown, setShowDropdown] = useState(false);
const {user} =useSelector((state)=>state.auth);
  const { tasksList = [] } = useSelector((state) => state.tasks);
  const { userList = [] } = useSelector((state) => state.users);
  const { projectList = [] } = useSelector((state) => state.projects); 

  const overdueTasks = getOverdueTasks(tasksList);

  const getUserName = (userId) => {
    const user = userList.find((u) => String(u.id) === String(userId));
    return user?.name || "Unknown User";
  };

  const getProjectName = (projectId) => {
    const project = projectList.find(
      (p) => String(p.id) === String(projectId));
    return project?.projectname || "Unknown Project";
  };
  useEffect(()=>{
    if(user?.id)
    dispatch(fetchNotifications());
  },[dispatch, user?.id]);

   

  const myUnreadNotifications = notificationList.filter(
    (n)=>String(n.userid)===String(user?.id) && !n.isRead
  )
  return (
    <div style={{ position: "relative", display: "inline-block"}}>
      <Link
        to="/notifications" 
        style={{ fontSize: "24px",textDecoration:"none" }}
      ><FaBell/></Link>

        {myUnreadNotifications.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-5px",
              right: "-8px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 7px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            {myUnreadNotifications.length}
          </span>
        )}
      

      {showDropdown && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "40px",
            width: "350px",
            maxHeight: "400px",
            overflowY: "auto",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            zIndex: 1000,
            padding: "10px",
          }}
        >
        
           
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
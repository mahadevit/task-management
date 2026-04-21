import React, { useEffect } from 'react'
import{  
    fetchNotifications,
    markAllNotificationsRead,
    markNotificationRead

} from '../features/notifications/NotificationSlice'
import { useDispatch, useSelector } from 'react-redux'

const Notifications = () => {
    const dispatch=useDispatch();
    const{notificationList,loading}=useSelector((state)=>state.notifications)
    const {user}=useSelector((state)=>state.auth);

    useEffect(()=>{
        if(user?.id){
           dispatch(fetchNotifications()) 
        }
    },[dispatch,user?.id])
    const myNotifications= notificationList.filter(
        (n)=>String(n.userid)===String(user?.id)
    )
  return (
    <div className='mt-3'>
      <h2>{user?.role==="admin" ? "Admin Notifications" : "My Notifications"}</h2>
      <button className='btn btn-success mb-3'
      onClick={()=>dispatch(markAllNotificationsRead(user.id))}>
            Mark All Read
      </button>
      {loading ?(
        <p>Loading...</p>
      ):myNotifications.length===0 ? 
      (<p>No notifications found</p>):(
        <ul className='list-group'>
            {myNotifications.map((n)=>(
                <li key={n.id}
                className={`list-group-item d-flex justify-content-between ${!n.isRead ? "fw-bold":""}`}>
                    <span>{n.message}</span>
                    {!n.isRead && (
                        <button className='btn btn-sm btn-primary'
                        onClick={()=>dispatch(markNotificationRead(n))}>Mark Read</button>
                    )

                    }
                </li>
            ))}
        </ul>
      )
    }
    </div>
  )
}

export default Notifications

import React from 'react'
import {useSelector} from 'react-redux';

const DashboardStats = () => {
    const {tasks}=useSelector((state)=>state.tasks);

    const completed=tasks.filter(t=>t.status==="Completed").length;
    const pending=tasks.filter(t=>t.status==="Pending").length;
    return (
    <div className='dashboard'>
      <div>Total Tasks:{tasks.length}</div>
      <div>Completed:{completed}</div>
      <div>Pending:{pending}</div>
    </div>
  )
}

export default DashboardStats

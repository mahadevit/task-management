import React, { useEffect } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import { fetchTasks } from '../../features/task/TaskSlice';


const TaskList = () => {
    const dispatch=useDispatch();
    const{tasks,loading}=useSelector((state)=>state.tasks)
 
     useEffect(()=>{
        dispatch(fetchTasks());
     },[dispatch]);

     if(loading) return <p>loading...</p>;
  return (
    <div>
      <h2>Task list</h2>
      {tasks.map((task)=>(
        <div kay={task.id}>
            <h4>{task.title}</h4>
            <p>{task.status}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskList

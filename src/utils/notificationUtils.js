import { parseDate } from "./dateFormatter";

export const getOverdueTasks=(tasks=[])=>{
    const today=new Date();    
    today.setHours(0,0,0,0);

    //remove time from today
    return tasks.filter((task)=>{
        if(!task.duedate) return false;

        const status = (task.status||"").toLowerCase;
        if(status==="completed") return false;

        const dueDate=parseDate(task.duedate);
        if(!dueDate||isNaN(dueDate.getTime())) return false;

        dueDate.setHours(0,0,0,0);

        return dueDate < today;
    })
}
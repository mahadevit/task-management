/* eslint-disable no-constant-condition */
 export const generateId = ( role, list = []) => { 
  
  const rolePrefixMap={
    admin:"ADM",
    project:"PROJ",
    employee:"EMP",
    manager:"MNGR",
    developer:"DEV",
    tester:"TST",
    hr:"HR",
    teamlead:"TL",
    support:"SUP",
    task: "TASK", 
    notification: "NOTI"

  }
  const prefix = rolePrefixMap[role?.toLowerCase()] || "USR";
  //filter same-prefix users
  const filtered=list.filter((u)=>u.id?.startsWith(prefix));

  //find highest existing number
  const maxNumber = filtered.reduce((max,user)=>{
    const num=parseInt(user.id.split("-")[1])||0;
    return num > max?num:max
  },0)

  const newNumber = maxNumber +1; 
  
  const paddedNumber = String(newNumber).padStart(3, "0");

  return `${prefix}-${paddedNumber}`;
};
  
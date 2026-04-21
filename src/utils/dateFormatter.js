/* eslint-disable no-unused-vars */
export const formatDate=(date)=>{
    if(!date) return "";
    const d=new Date(date);
    const day=String(d.getDate()).padStart(2,"0");
    const month=String(d.getMonth()+1).padStart(2,"0");
    const year=d.getFullYear();

    return `${day}/${month}/${year}`;
}

export const parseDate = (dateStr) => {
  if (!dateStr) return null;

  // if already Date
  if (dateStr instanceof Date) return dateStr;

  //id dd/mm/yyyy
  if(typeof dateStr === "string" && dateStr.includes("/")){
    const[day,month,year]=dateStr.split("/");
    return new Date(year,month - 1, day);
  }

  //fallback
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime())?null:parsed;
 
};
 
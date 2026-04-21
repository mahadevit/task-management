import React from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router-dom';

const RoleRoute = ({allowedRoutes}) => {
   const{user}=useSelector((state)=>state.auth);
   if(!user){
    return <Navigate to="/login" replace/>;
   }
   return allowedRoutes.includes(user.role)
   ?<Outlet/>
   :<Navigate to="/unauthorized" replace/>
}

export default RoleRoute

import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';
const ProtectedRoute = ({children}) => {
    const{user}=useSelector((state)=>state.auth);
    //if not logged in
    if(!user){
        return<Navigate to="/" replace/>
    }
    
  return  children;
}

export default ProtectedRoute;

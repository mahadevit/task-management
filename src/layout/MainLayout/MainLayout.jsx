import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../../pages/Header'
import Sidebar from '../../pages/Sidebar'
import Breadcrumbs from '../../pages/Breadcrumbs'
const MainLayout = () => {
  
      const selectedStatus = location.state?.status || "";
      const breadcrumbLabel =selectedStatus
     ?` ${selectedStatus.charAt(0).toLowerCase() + selectedStatus.slice(1)} Tasks`
     :"";
  return (
     
    
    <>
    <Header/>
    <div className='main-wrapper'>
        <Sidebar/>
        <div className='wrapper'>
           <Breadcrumbs extraLabel={breadcrumbLabel}/>
          <Outlet/>
        </div>
       
        
    </div>
      </>
  )
}

export default MainLayout

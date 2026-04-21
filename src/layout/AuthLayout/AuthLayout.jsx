import React from 'react'
import Login from '../../pages/Login' 
import styles from './auth.module.scss';
const AuthLayout = () => {
  return (
   
   <div className="container-fluid min-vh-100">    
      <div className={`${styles.fullRow} row`}>
        <div className="col-12 col-md-8 p-0">
            <div className={`${styles.loginLeftSide} min-vh-100`}>
                <h1 className={`${styles.h1}`}>Welcome To Task Management </h1>
            </div>
        </div>
        <div className='col-12 col-md-4'>
          <div className={`${styles.loginRightSide}`}>
             <Login/>
          </div>
           
        </div>
      </div>
    </div>
  )
}

export default AuthLayout

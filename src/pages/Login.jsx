/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import React, { useEffect, useState } from 'react'
import {loginUser} from "../features/auth/AuthSlice"
import { fetchUser } from '../features/users/UserSlice';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styles from '../layout/AuthLayout/auth.module.scss'
import ForgotPassword from './ForgotPassword';
import ChangePassword from './ChangePassword';

const Login = () => {

  const dispatch=useDispatch();
  const navigate=useNavigate();

  const[showModal, setShowModal]=useState(false);
  const[modalType,setModalType]=useState("");

 
  const{userList }=useSelector((state)=>state.users);
  const { user } = useSelector((state) => state.auth);
  const[formData, setFormData]=useState({
    username:"",
    password:""
  });
  const[errors,setErrors]=useState({
    username:"",
    password:"",
    invalid:""
  });
 const[modalErrors, setModalErrors]=useState({
        email:"",
        oldPassword:"",
        newPassword:"",
        confirmPassword:"",
        invalid:""
      })
  useEffect(()=>{ 
    dispatch(fetchUser()); 
  },[dispatch]);
 


  const handleChange=(e)=>{
    const{name, value}=e.target;
    setFormData((prev)=>({
      ...prev,
      [name]:value,
    }));

    setErrors((prev)=>({
      ...prev,
      [name]:"",
      invalid:""
    })); 
  }  

  const validateForm=()=>{
    let newErrors={
      username:"",
      password:"",
      invalid:""
    };  
  let isValid=true;

  if(!formData.username.trim()){
    newErrors.username="User is required";
    isValid=false;
  }
  if(!formData.password.trim()){
    newErrors.password="Password is required";
    isValid=false;
  }
  setErrors(newErrors);
  return isValid;
}
  const onSubmit=async(e)=>{
      e.preventDefault();
      if(!validateForm()) return;  

      // const resultAction=await dispatch(
      //   logUser({
      //     username:formData.username.trim(),
      //     password:formData.password.trim(),
      //   })
      // );

      // if(logUser.fulfilled.match(resultAction)){
      //   const loggedInUser=resultAction.payload;

      //   if(loggedInUser.role==="admin"){
      //     navigate("/dashboard");
      //   }else{
      //     navigate(`/profile/${loggedInUser.id}`);
      //   }
      // }else{
      //   setErrors((prev)=>({
      //     ...prev,
      //     invalid:resultAction.payload || "Invalid Username or Password"
      //   }))
      // }

      const enteredUername=formData.username.trim();
      const enteredPassword=formData.password.trim();

      const existingUser=userList.find(
        (u)=>u.username===enteredUername
      );

      if(!existingUser){
        setErrors((prev)=>({
          ...prev,
          invalid:"Invalid Username"
        }));
        return;
      }
      if(existingUser.password!==enteredPassword){
        setErrors((prev)=>({
          ...prev,
          invalid:"Invalid Password"
        }));
        return;
      } 
      dispatch(loginUser(existingUser));//store redux  
      if(existingUser.role==="admin"){
        navigate("/dashboard");
      }else{
        navigate(`/profile/${existingUser.id}`)
      }
     
  }
  
  return (
    <> 
    <div className={`${styles.loginForm} min-vh-100`}>
      <form onSubmit={onSubmit} className={`${styles.fullRow}`}>
        <h2 className="text-center mb-3">Login</h2>
        {errors.invalid && (
            <p className="text-danger m-0">{errors.invalid}</p>
        )}
         
        <div className='row'>
            <div className='col-md-12'>
              <input type="text" name="username" value={formData.username} 
              onChange={handleChange} className={`form-control ${errors.username? "is-invalid":""}`}/>
              {errors.username && (<p className='text-danger m-0'>{errors.username}</p>)} 
            </div>
            </div>
            <br/>
          <div  className='row'>
             <div className='col-md-12'>
               <input type="password" name="password" value={formData.password} 
                  onChange={handleChange} className={`form-control ${errors.password || errors.invalid ? "is-invalid":""}`}/>
                  {errors.password && (<p className='text-danger m-0'>{errors.password}</p>)}    
              </div>
          </div> 
          <div className='row'>
            <div className='col-md-12'>
               <div className={`${styles.changeWrap}`}>
                  <button type="button" className='btn btn-link text-right m-2 p-0' 
                  onClick={()=>{
                    setShowModal(true);
                    setModalType("change")                     
                    }
                    }>Change Password</button>
                   <button
                  type="button"
                  className="btn btn-link text-right m-2 p-0"
                  onClick={() => {
                    setShowModal(true);
                    setModalType("forgot")
                     setModalForm({
                      oldPassword:"",
                      newPassword:"",
                      confirmPassword:"",                      
                    })
                    setModalErrors({
                       oldPassword:"",
                      newPassword:"",
                      confirmPassword:"",  
                      invalid:""
                    })
                  }}
                >
                  Forgot Password
                </button>
                </div>
            </div>
           
          </div>
            <div  className='row'>
            <div className='col-md-12'>
              <button type="Submit" className='btn btn-primary'>Submit</button>
            </div>
        </div>
      </form>
    


      {/* React Modal */}
      {showModal && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {modalType==="forgot" ? "Forgot Password" : "Change Password"}
                  </h5>
                  <button type="button"   className="btn-close" onClick={() => setShowModal(false)}>
                    <i className='fa fa-close'></i>
                  </button>
                </div>

                <div className="modal-body">
                  {modalErrors.invalid && (
                    <p className='text-denger'>{modalErrors.invalid}</p>
                  )}
                   {/**Forgot Password */ }
                   {modalType==="forgot" && (
                    <ForgotPassword
                    userList={userList}
                    setShowModal={setShowModal}/>
                   )}
                   {/* Change password */}
                   {modalType==="change" && (
                    <ChangePassword
                     userList={userList}
                     username={formData.username}
                    setShowModal={setShowModal}/>
                   )}           
                </div>   
                
                </div>
              </div>
            </div>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowModal(false)}
          ></div>
        </>
      )}
    </div>
    </>

  
  )
}

export default Login

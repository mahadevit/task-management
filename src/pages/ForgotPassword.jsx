import React, { useState } from 'react' 
const ForgotPassword = ({userList, setShowModal}) => {
    const[error,setError]=useState("");
    const[email,setEmail]=useState("");
    const[success, setSuccess]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");

        //required validation
        if(!email.trim()){
            setError("Email is required");
            return;
        }
        //email format validation
        const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.trim())){
            setError("Enter a vlaid email address");
            return;
        }

        //check if email exists in userlist
        const existingUser=userList.find(
            (user)=>user.email.toLowerCase()===email.trim().toLowerCase()
        );
        if(!existingUser){
            setError("Email not found");
            return;
        }
        //success
        setSuccess("Password reset link sent successfully");

        //optional: auto close model after 2sec
        setTimeout(()=>{
            setShowModal(false);
            setEmail("");
            setSuccess("");
        },2000);
    }
  return (
    <form onSubmit={handleSubmit}>
      <div className='mb-3'>
        <input type="email" className={`form-control ${error ? "is-valid":""}`}
        placeholder='Enter your email' onChange={(e)=>setEmail(e.target.value)}/>
        {error && <p className='text-danger m-0 mt-1'>{error}</p>}
        {success && <p className='text-success m-0 mt-1'>{success}</p>}
      </div>
      <div className='text-end'>
        <button type="submit" className='btn btn-primary mx-3'>Send Reset Link</button>
        <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
      </div>
    </form>
  )
}

export default ForgotPassword

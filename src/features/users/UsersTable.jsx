import React, { useEffect, useMemo,useState } from 'react'
import {  fetchUser,deleteUser,setEditUser } from "../users/UserSlice";
import { useDispatch, useSelector } from 'react-redux'; 
import { Link } from 'react-router-dom';
const UserTable = () => {
  const dispatch=useDispatch(); 
  const {userList,loading, error } = useSelector((state) => state.users);  
  const[searchRole,setSearchRole]= useState("");

  useEffect(() => {
    dispatch(fetchUser());
}, [dispatch]);

const handleSearch=(e)=>{   
  setSearchRole(e.target.value);  
}
  

const filteredUser=useMemo(()=>{
  if(!searchRole) {return userList;}
  return userList.filter((user)=>
  user.role?.toLowerCase()===searchRole.toLowerCase())
},[userList,searchRole])

  return (
    <div className='row'> 
      <div className='col-md-12'>
        <div className='d-flex mb-2'>
              <select class="form-control mr-sm-2"
                onChange={handleSearch}
                value={searchRole.role} > 
                  <option value="">All Users</option>
                  <option value="admin">Admin</option>
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
               </select>
            </div>
        <h2 className='mb-3'>User List</h2>
      
      {/* Loading */}
      {loading && <p>Loading users...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      
         <table className="table-modern">
          <thead>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th> 
            <th>Role</th>
            <th>Action</th>
          </thead>
          <tbody>
            {filteredUser.length === 0 ? (
              <tr>
                <td colSpan="5">
                  No Record Found
                </td>
              </tr>
            ) : (
              filteredUser.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td><Link to={`/profile/${user.id}`}>{user.username}</Link></td>                 
                  <td>{user.email}</td> 
                  <td>{user.role}</td>
                  <td>
                    <button type="button" onClick={() => dispatch(setEditUser(user))}  className="btn btn-primary editBtn">
                     <i class="fa fa-pencil" aria-hidden="true"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(deleteUser(user.id))}
                      style={{ marginLeft: "10px" }} className="btn btn-danger deleteBtn"
                    >
                      <i class="fa fa-trash-o" aria-hidden="true"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>
    
      {/* Show edit form */}
</div>
    </div>
  )
}

export default UserTable

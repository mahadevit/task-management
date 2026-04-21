
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser, clearEditUser } from "../features/users/UserSlice";
import UsersTable from '../features/users/UsersTable';
import { generateId } from '../utils/idGenerator';

const AddUsers = () => {
  //const navigate=useNavigate();
  const dispatch = useDispatch();
  const { userList, loading, error, editUser } = useSelector((state) => state.users);
  const [editId, setEditId] = useState(null);
  const{user}=useSelector((state)=>state.auth)
  const [formData, setUserData] = useState({
    username: "",
    password: "",
    email: "",
    role: ""
  });


  useEffect(() => {
    if (editUser) {
      setUserData(editUser);
      setEditId(editUser.id)
    }
  }, [editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  const Reset=()=>({
  username: "",
      password: "",
      email: "",
      role: ""
})

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password || !formData.email || !formData.role) {
      alert("Please fill all fields");
      return;
    }
    if (editId) {
      dispatch(updateUser({ id: editUser.id, data: formData }))
    //  dispatch(clearEditUser());
     // setEditId(null);
    }
    else {
      dispatch(addUser({
        id: generateId(formData.role, userList),
        ...formData,
      }))

    }
    setUserData({
      username: "",
      password: "",
      email: "",
      role: ""
    });

  }

  return (
    <div style={{ padding: "20px" }}>
       
        <h2 className='mb-3'>Add User/Employee</h2>
       
      <form onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-md-3 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>User Name: </label> <br />
            <input
              name="username"
              placeholder="User Name"
              value={formData.username}
              onChange={handleChange}
            />


          </div>
          <div className='col-md-3 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Email: </label> <br />
            <input
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />

          </div>
          <div className='col-md-3 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Password: </label> <br />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange} />
          </div>
          <div className='col-md-3 captionDiv'>
            <span className="required">*</span>
            <label className='lblName'>Select Role: </label> <br />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </div>
        </div>
        <div className='row'>
          <div className='col-md-12'>
            {/* Error from API */}
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button type="submit" disabled={loading} className='btn btn-primary'>
              {editId ? "Update User" :"Add User"}
            </button>
            {/* <button type='submit' className='btn btn-secondary mx-2' onClick={()=>Reset()}>
              {editId ? "Reset" : "Add User"} 
            </button> */}
           
          </div>
        </div>
      </form>
      
      <UsersTable />
    </div>
  )
}

export default AddUsers

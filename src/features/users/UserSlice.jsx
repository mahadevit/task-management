import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchUsersAPI,
  addUserAPI,
  deleteUserAPI,
  updateUserAPI,
} from "./userAPI";


export const fetchUser=createAsyncThunk("/users/fetchUser",async () => {
  return await fetchUsersAPI();
})
export const addUser=createAsyncThunk("/users/addUser",async (userData) => {
  return await addUserAPI(userData);
})
export const updateUser=createAsyncThunk("/users/updateUser",async ({id,data}) => {
  const respone=await updateUserAPI(id,data);
  return respone;
})
export const deleteUser=createAsyncThunk("/users/deleteUser",async (id) => {
  return await deleteUserAPI(id);
})
 
const userSlice=createSlice({
  name:"users",
  initialState:{
     userList:[],
     loading: false,
     error:"",
     editUser: null,
  },
  reducers:{
     setEditUser: (state, action) => {
      state.editUser = action.payload;
    },
    clearEditUser: (state) => {
      state.editUser = null;
    }, 
  },
  extraReducers:(builder)=>{
    builder

    //fetch users
    .addCase(fetchUser.pending,(state)=>{
      state.loading=true;
      console.log(state);
    })
    .addCase(fetchUser.fulfilled,(state, action)=>{
      state.loading=false;
      state.userList=action.payload;
    })
    
    .addCase(fetchUser.rejected,(state)=>{
      state.loading=false;
      state.error="Failed to fecth users";
    })


    //add user
    .addCase(addUser.pending,(state)=>{
      state.loading=true;  
      state.error=null;      
    })
    .addCase(addUser.fulfilled,(state,action)=>{
      state.loading=false;
      state.userList.push(action.payload);
    })
    .addCase(addUser.rejected,(state,action)=>{
      state.loading=false;
     state.error=action.error.message;
    }) 
  
//update
      .addCase(updateUser.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
        .addCase(updateUser.fulfilled, (state, action) => {
          state.loading=false;
        const index = state.userList.findIndex(
          (u) => u.id === action.payload.id
        );
       // if(user){user.password=newPassword}
        if (index !== -1) {
          state.userList[index] = action.payload;
        }
      })
      .addCase(updateUser.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.error.message;
      })

    //delete user 
      .addCase(deleteUser.pending,(state)=>{
           state.loading=true;
           state.error=null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
           state.loading=false;
           state.userList = state.userList.filter(
               (user) => String(user.id) !== (action.payload));
     })
    .addCase(deleteUser.rejected,(state,action)=>{
           state.loading=false;
           state.error=action.error.message;
    });
 
  }
  
}) 
export const{setEditUser,clearEditUser,updateUserPassword}=userSlice.actions;
export default userSlice.reducer;
 
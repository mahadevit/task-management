import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI } from "./AuthAPI";

export const logUser = createAsyncThunk(
  "auth/loginUser",
  async (loginData, thunkAPI) => {
    try {
      const users = await loginAPI(loginData);

      if (users.length === 0) {
        throw new Error("Invalid email or password");
      }

      return users[0];
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
const savedUser=JSON.parse(localStorage.getItem("loggedInUser"));

const authSlice = createSlice({
  name: "auth",
  initialState: { 
    user:savedUser || null,
    loading:false,
    error:null,
  },
  reducers: {
    loginUser:(state,action)=>{
      state.user=action.payload; 
     localStorage.setItem("loggedInUser", JSON.stringify(action.payload))
    },
    logoutUser: (state) => {
      state.user = null; 
      localStorage.removeItem("loggedInUser");
    }
  },  
  //  extraReducers:(builder)=>{
  //   builder
  //   .addCase(logUser.pending,(state)=>{
  //     state.loading=true,
  //     state.error=null;
  //   })
  //   .addCase(logUser.fulfilled,(state,action)=>{
  //     state.loading=false,
  //     state.user=action.payload;
  //     localStorage.setItem("loggedInUser", JSON.stringify(action.payload))
  //   })
  //   .addCase(logUser.rejected,(state,action)=>{
  //     state.loading=false,
  //     state.error=action.payload;
  //   })
  // }
});

export const { logoutUser , loginUser} = authSlice.actions;
export default authSlice.reducer;
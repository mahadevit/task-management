import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
 
import {
  fetchTasksAPI,
  addTaskAPI,
  deleteTaskAPI,
  updateTaskAPI,
} from "./TaskAPI";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  return await fetchTasksAPI();
});

export const addTask = createAsyncThunk("tasks/addTask", async (taskData) => {
  return await addTaskAPI(taskData);
});

export const updateTask=createAsyncThunk(
    "tasks/updateTask",
    async({id, updatedTask})=>{
        return await updateTaskAPI(id,updatedTask);
    }
)
export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id) => {
  return await deleteTaskAPI(id);
//    await api.delete(`/tasks/${id}`);
//   return id;
});
 

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasksList: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    //fetch
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true; 
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasksList = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //add
      .addCase(addTask.pending,(state)=>{
        state.loading=true,
        state.error=null;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.loading=false;
        state.tasksList.push(action.payload);
      })
      .addCase(addTask.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.error.message;
      })

      //update
      .addCase(updateTask.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(updateTask.fulfilled,(state,action)=>{
        state.loading=false;
        state.tasksList=state.tasksList.map((task)=>
        String(task.id)===String(action.payload.id)?action.payload:task);
      })
      .addCase(updateTask.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.error.message;
      })

      
      //delete
      .addCase(deleteTask.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading=false;
        state.tasksList = state.tasksList.filter(
            (task) => String(task.id) !== (action.payload));
      })
      .addCase(deleteTask.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.error.message;
      });
  },
});

export default taskSlice.reducer;
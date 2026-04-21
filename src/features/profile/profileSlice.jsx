import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { fetchProfileAPI, addProfileAPI, updateProfileAPI, deleteProfileAPI } from '../profile/profileAPI'


export const fetchProfile = createAsyncThunk("projects/fetchProfile", async () => {
  return await fetchProfileAPI();
})
export const addProfile = createAsyncThunk("projects/addProfile", async (data) => {
  return await addProfileAPI(data);
})
export const updateProfile = createAsyncThunk("profiles/updateProfile", async ({ id, data }) => {
  return await updateProfileAPI(id, data);
})
export const deleteProfile = createAsyncThunk("profiles/delete", async (id) => {
  return await deleteProfileAPI(id)
});

const profileSlice = createSlice({
  name: "profiles",
  initialState: {
    profileList: [],
    error: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      //fecth
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profileList = action.payload
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.message;
      })

      //add user

      .addCase(addProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(addProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profileList.push(action.payload);
      })
      .addCase(addProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.message;
      })

      //update
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false,
          state.projectList = state.projectList.map((project) =>
            String(project.id) === String(action.payload.id) ? action.payload : project);
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false,
          state.error = action.error.message
      })

      //delete
      .addCase(deleteProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.projectList = state.projectList.filter(
          (project) => String(project.id) !== String(action.payload));
      })
      .addCase(deleteProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

  }
})

export default profileSlice.reducer;

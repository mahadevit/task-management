import { configureStore } from '@reduxjs/toolkit' 
import authReducer from '../features/auth/AuthSlice'
import taskReducer from '../features/task/TaskSlice'
import usersReducer from '../features/users/UserSlice'
import projectReducer from '../features/projects/projectSlice'
import profileReducer from '../features/profile/profileSlice'
import notificationReducer from '../features/notifications/NotificationSlice'

export const store = configureStore({
    reducer:{
        auth:authReducer,
        tasks: taskReducer,
        users: usersReducer,
        projects: projectReducer,
        profiles:profileReducer,
        notifications:notificationReducer,
    }
}) ; 

 

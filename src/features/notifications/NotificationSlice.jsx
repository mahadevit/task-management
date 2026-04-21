import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../taskAPI/taskmngt'

//fecth notification
export const fetchNotifications=createAsyncThunk(
    "notifications/fecthNotifications",
    async()=>{
        const res=await api.get("/notifications");
        return res.data;
    }
)

//add notification
export const addNotification=createAsyncThunk(
     "notifications/addNotification",
     async(notification)=>{
        const res= await api.post("/notifications", notification);
        return res.data;
     }
)
 
//mark one notification as read
export const markNotificationRead=createAsyncThunk(
    "notifications/markNotificationRead",
     async (notification)=>{
        const updated={...notification, isRead:true};
        const res= await api.put(`/notifications/${notification.id}`, updated);
        return res.data
     }
)

//mark all notification as read for a user

export const markAllNotificationsRead = createAsyncThunk(
    "notifications/markAllNotificationsRead",
    async(userId,{getState})=>{
        const allNotifications=getState().notifications.notificationList;

        const userNotifications = allNotifications.filter(
            (n)=>String(n.userid)===String (userId) && !n.isRead);
        for(let notification of userNotifications){
            await api.put(`/notifications/${notification.id}`,{
                ...notification,
                isRead:true
            })
        }
        return userId;
    }
)
const NotificationSlice= createSlice({
    name:"notifications",
    initialState:{
        notificationList:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        //fetch
        .addCase(fetchNotifications.pending,(state)=>{
            state.loading=true,
            state.error=null
        })
        .addCase(fetchNotifications.fulfilled,(state,action)=>{
            state.loading=false,
            state.notificationList=action.payload;
        })
        .addCase(fetchNotifications.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message;
        })

        //add notification

        .addCase(addNotification.fulfilled,(state,action)=>{
            state.notificationList.push(action.payload);
        })

        //read notification
        .addCase(markNotificationRead.fulfilled,(state,action)=>{
            const index =state.notificationList.findIndex(
                (n)=>String(n.id)===String(action.payload.id)
            )
            if(index !==-1){
                state.notificationList[index]=action.payload;
            }
        })

        //read all notification

        .addCase(markAllNotificationsRead.fulfilled,(state, action)=>{
            state.notificationList=state.notificationList.map((n)=>
           String(n.userId)===String(action.payload) ? {...n,isRead:true}:n
            )
        })
    }
})


export default NotificationSlice.reducer;


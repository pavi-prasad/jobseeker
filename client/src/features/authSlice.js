import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const registerUser = createAsyncThunk('auth/register',async(data) => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`,data)
    return response.data 
})

export const loginUser = createAsyncThunk('auth/login',async(data) => {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`,data)
    return response.data
})

const currentuser = JSON.parse(localStorage.getItem('currentuser'))
const token = JSON.parse(localStorage.getItem('token'))

const initialState = {
    user: currentuser || null,
    token:token || null,
    loading:false
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        logout :(state) =>{
            state.user = null
            state.token = null

            localStorage.removeItem('currentuser')
            localStorage.removeItem('token')
        }

    },
    extraReducers:(builder) =>{
        builder.addCase(registerUser.pending,(state) =>{
            state.loading=true
        })
        .addCase(registerUser.fulfilled,(state,action)=>{
            if(action.payload.error){
                alert(action.payload.error)
            }
            if(action.payload.messege){
                alert(action.payload.messege)
            }
            state.loading=false
        })
        .addCase(loginUser.pending,(state) =>{
            state.loading=true
        })
        .addCase(loginUser.fulfilled,(state,action) => {
            state.token = action.payload.token
            localStorage.setItem('token',JSON.stringify(state.token))
            state.user = action.payload.user
            localStorage.setItem('currentuser',JSON.stringify(state.user))
            state.loading = false;
        })
        .addCase(loginUser.rejected,(state) => {
            state.loading = false
        })
    }
})
export default authSlice.reducer

export const {logout} = authSlice.actions
import React from 'react'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { loginUser } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [formdata,setFormdata] = useState({
            email:"",
            password:""
           
        })
    
        
        const  handleInput = (e) =>{
            const {name,value}= e.target
            setFormdata((prev) => ({...prev,[name] : value}))
        }
        const handleSubmit = (e) => {
            e.preventDefault()
            dispatch(loginUser(formdata))
            navigate('/')
            alert('Logged in')
        }

  return (
    <form onSubmit={handleSubmit} action="">
        <input onInput={handleInput} name='email' value={formdata.email} type="email" placeholder='Enter email'/>
        <input onInput={handleInput} name='password' value={formdata.password} type="password" placeholder='Enter password' />
        <button type='submit' > Login</button>
    </form>
  )
}

export default Login

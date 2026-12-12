import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { registerUser } from '../features/authSlice'

const Register = () => {

        const dp = useDispatch()
        const user = useSelector((s) => s.auth.user)
    const [formdata,setFormdata] = useState({
        username:"",
        email:"",
        password:"",
        role:""
    })

    const  handleInput = (e) =>{
        const {name,value}= e.target
        setFormdata((prev) => ({...prev,[name] : value}))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        dp(registerUser(formdata))
    }

  return (
    <form onSubmit={handleSubmit} action="">
        <input onInput={handleInput} name='username' value={formdata.username} type="text" placeholder='Enter username' />
        <input onInput={handleInput} name='email' value={formdata.email} type="email" placeholder='Enter email'/>
        <input onInput={handleInput} name='password' value={formdata.password} type="password" placeholder='Enter password' />

        <select
                name="role"
                value={formdata.role}
                onChange={handleInput}
            >
                <option value="">Select Role</option>
                <option value="employer">employer</option>
                <option value="job_seeker">job_seeker</option>
            </select>
        <button type='submit' > Register</button>
    </form>
      
  )
}

export default Register

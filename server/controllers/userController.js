import UserModel from "../models/userModel.js";
import  bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const registerUser = async(req,res) =>{
    const {username,email,password,role} = req.body
    if(!username || !email || !password || !role){
        return res.json({error:"Enter all input fields"}) 
    }
    const user = await UserModel.findOne({email})
    if(user){
        return res.json({error:"User is already registered with this email"})
    }

    const hashpass = await bcrypt.hash(password,10)

    const newUser = await UserModel.create({
        username,
        email,
        password:hashpass,
        role
    })
    
    res.status(201).json({messege:"User registered successfully",newUser})
   
}

export const loginUser = async(req,res) =>{
    const {email,password} = req.body

    if(!email || !password){
        return res.json({error:"Enter all input fields"})
    }
    const user = await UserModel.findOne({email})

    if(!user){
        return res.json({error:"User is not registered"})
    }
    const verified = await bcrypt.compare(password,user.password)

    if(!verified){
        return res.json({error:"Invalid credentials"})
    }
    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET)

    res.json({messege:"Login Successfully",token,user:{username:user.username,email:user.email,role:user.role}})
}

export const getDetails = async(req,res) =>{
   res.json({user:req.user})
}
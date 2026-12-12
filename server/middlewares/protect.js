import jwt from 'jsonwebtoken'
import UserModel from '../models/userModel.js'
import dotenv from 'dotenv'
dotenv.config()



export const authenticate = async (req,res,next) => {
    const token = req.headers.authorization
    const verified = jwt.verify(token,process.env.JWT_SECRET)
    if(verified){
        const user = await UserModel.findOne({_id:verified.userId})
        req.user = {username:user.username,role:user.role}
        next()
    }else{
        res.json({error:"No token found"})
    }
}
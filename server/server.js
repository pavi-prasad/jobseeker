import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from './config/db.js'
import userRouter from './routes/userRouter.js'


dotenv.config()

const app = express()


app.use(express.json())
app.use(cors())
app.use('/auth',userRouter)


const port = process.env.PORT || 5000

app.listen(port,() =>{
    console.log(`Server Started on port ${port}`)
})

connectDB()
import express from "express"
import checkDBConnection from "./DB/db.connection.js"
import userModel from "./DB/models/userModel/userModel.js"
import userRouter from "./DB/module/userModule/user.controller.js"
const app=express()
const port = 3000

const bootstrab=()=>{
app.use(express.json())

checkDBConnection()
app.use("/user",userRouter)

app.use((req,res,next)=>{
   throw new Error(`no page with this URL ${req.originalUrl}`,{cause:404})

    // res.status(404).json({message:`no page with this URL ${req.originalUrl}`})
})
app.use((err,req,res,next)=>{
    res.status(err.cause||500).json({message:err.message,stack:err.stack})
})
app.listen(port,()=>{
        console.log("hi from server")
    })




}
export default bootstrab
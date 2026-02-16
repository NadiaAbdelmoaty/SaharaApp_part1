// import { compare, hash } from "bcrypt"
import { providerEnum } from "../../../common/emun/user.enum.js"
import { successResponce } from "../../../common/utlits/response.success.js"
import { decrypt, encrypt } from "../../../common/utlits/security/encrypt.security.js"
import { compare, hash } from "../../../common/utlits/security/hash.security.js"
import { GenerateToken, verifyToken } from "../../../common/utlits/security/token.service.js"
import * as db_service from "../../db.service.js"
import userModel from "../../models/userModel/userModel.js"
// import {hashSync,compareSync, compare, hash} from"bcrypt"
import jwt from "jsonwebtoken"
import {v4 as uuidv4} from "uuid"


export const signUp =async (req,res,next)=>{
const {userName,email,password,gender,age,phone,confirmed,provider}=req.body

if(await db_service.findOne({model:userModel,filter:{email}})){
   throw new Error("email alredy exists exists")

   
}
   const user =  await db_service.create({model:userModel,data:{userName,email,password:hash({plainText:password}),gender,age,phone:encrypt(phone),confirmed,provider}})
    successResponce({res,status:201,data:user})

    
}
export const signIn =async (req,res,next)=>{
const {email,password}=req.body
const user = await db_service.findOne({model:userModel,filter:{email,provider:providerEnum.system}})
if(!user){
   throw new Error("email is not exists",{cause:404})
}

if(!compare({plainText:password,cipherText:user.password})){
   throw new Error("password is not valid")

}

const access_token = GenerateToken({payload:{id:user._id,email:user.email},secret_key:"nadia"})
// const aacess_token =jwt.sign({id:user._id,email:user.email},"nadia",{
//    // expiresIn:60    // deadline
//    // noTimestamp:true   // createdat
//    // issuer:"http://locahost/3000" // who seds this token
//    // audience:"http://localhost/4000"  who will receve this token
//    // notBefore:60*60     //when will this token work after 1 hour
//    // jwtid:uuidv4()   // add a random thing to the token to use it to revocke the token
//    // npm uuid 
// })
    successResponce({res,data:access_token})




    
}
export const getProfile =async (req,res,next)=>{
// const {id}=req.params

// const decoded = jwt.verify(authorization,"nadia",{
//    // ignoreExpiration:true   //to ingnore the expiration time
// })


    successResponce({res,data:req.myuser})
   //  successResponce({res,data:{...user._doc,data:user}})





    
}
export const hiadmin=()=>{
console.log("hi admin")
}
export const hiuser=()=>{
console.log("hi user")
   
}
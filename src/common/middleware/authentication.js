import { verifyToken } from "../utlits/security/token.service.js"
import userModel from "../../DB/models/userModel/userModel.js"
import * as db_service from "../../DB/db.service.js"
export const aithentication=async(req,res,next)=>{

    const {authorization}=req.headers

    if(!authorization){
    throw new Error("token not exists")
    }

    //  فى حالة زودنا كلمة سر عالتوكن
    const [prefix,token]=authorization.split(" ")
    if(prefix !=="hihi"){
        throw new Error("invalid token prefix")
    }
    
    const decoded = verifyToken({token,secret_key:"nadia"})
if(!decoded || !decoded?.id){
    throw new Error("invalid token")
}
const user = await db_service.findOne({model:userModel,filter:{_id:decoded.id},select:"-password"})
if(!user){
   throw new Error("email is not exists",{cause:404})
}
req.myuser = user
next()
}
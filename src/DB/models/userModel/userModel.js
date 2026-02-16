import mongoose from "mongoose";
import { GenderEnum, providerEnum, roleEnum } from "../../../common/emun/user.enum.js";

const  userSchema = mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:5,
        trim:true

    },
    lastName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:5,
        trim:true
    },
    phone:{
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
       
    },
    password:{
          type:String,
        required:true,
        minLength:6,
        trim:true
    },
    age:Number,
    gender:{
          type:String,
       enum:GenderEnum.value,
       default:GenderEnum.male,

    },
    profilePicture:String,

    confirmed:Boolean,
    provider:{
          type:String,
             enum:providerEnum.value,
            default:providerEnum.system,
    },
      role:{
          type:String,
             enum:roleEnum.value,
            default:roleEnum.user,
    }
    // role:

},{
    timestamps:true,
    // filter only the data we have in schems if you send any other info it will not be stored in you db
    strictQuery:true ,
    toJSON:{virtual:true}
    // *****
})
userSchema.virtual("userName")

.get(function(){
    return this.firstName + " "+this.lastName
})
.set(function(v){
const [firstName,lastName] = v.split(" ")
this.set({firstName,lastName})
})

const userModel = mongoose.model.user||mongoose.model("user",userSchema)
export default userModel
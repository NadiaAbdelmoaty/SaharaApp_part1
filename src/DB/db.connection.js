import mongoose from "mongoose";

const checkDBConnection=async()=>{
    try {
        mongoose.connect("mongodb://127.0.0.1:27017/sarahaApp");
    console.log("connected to db");
    } catch (error) {
         console.log("can't connecte to db");
    }
}
export default checkDBConnection
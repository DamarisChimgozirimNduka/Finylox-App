import mongoose from "mongoose";
const Schema = mongoose.Schema;
const TempdbSchema = new Schema({
    name:{
        type: String,
        required: true,
    },
    phonenumber:{
        type:String,
        required:true
    },
    emailaddress:{
        type:String,
        required: true
    },
    emailisverified:{/*This is for saving email verification whether true or false via the otp been confirmed*/
        type:Boolean,
        required:true,
        default:false
    },
    password:{
        type: String,
        required:true
    },
    otp:{ /**to store the otp that was generated */
        type:String,   
    },
    otpExpires:{
        type:Date,

    }
  },  {timestamps:true});

const Tempdb = mongoose.model("TEMPDB", TempdbSchema)
export default Tempdb

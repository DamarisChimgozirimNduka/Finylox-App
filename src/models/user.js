import mongoose from "mongoose";
const Schema = mongoose.Schema;
const userSchema = new Schema({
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
    OtpExpires:{
        type:String
    },
    Otp:{
        type:String
    },
    Role:{
        type:String,
        enum: ["Customer", "Rider", "Admin","Vendor"], // enum means only this roles are allowed
        default:"Customer"
    },
    ProfilePic:{
        type:String,
        default:""
    }
   

},{timestamps:true});

const User = mongoose.model("User", userSchema)
export default User

import mongoose from "mongoose";
const Schema = mongoose.Schema;
const citiesSchema = new Schema({ 
    cityname:{
        type: String,
        required: true,
    },
    longitude:{
        type:String,
        required:true
    },
    latitude:{
        type:String,
        required: true
    },
    status:{
        type:String,
        required:true,
        enum:["Active", "Offline"],
        default:"Active"
    },
},{timestamps:true});

const Cities = mongoose.model("Cities", citiesSchema)
export default Cities

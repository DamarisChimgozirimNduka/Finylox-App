import mongoose from "mongoose";
const Schema = mongoose.Schema;
const BannerSchema = new Schema({
// this title and subtitle may not be needed if there is a designer always designing the banner so the admin will always just upload the banner created as the banner already has the text needed
Title:{
    type:String,
    required:true
},
Subtitle:{
    type: String,
     required:true
},
Image:{
    type:String,
     required:true
},
Link:{ // to help tell the frontend what page to redirect them to once they touch the banner
    type: String,
     required:true
},
isActive:{ // its the on and off to help in hiding banners we dont want to display 
    type:Boolean
},
StartDate:{// the date you want the banner to start displaying
    type: Date, 
    required:true
},
EndDate:{// The date you want the banner to stop displaying
    type:Date,
     required:true
},
Order:{ // the order at which you want it to be displayed whether first or second etc
    type:Number,
     required:true
},
},{timestamps:true})
const Banner = mongoose.model("Banner", BannerSchema)
export default Banner
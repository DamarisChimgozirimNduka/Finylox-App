import mongoose from "mongoose";
const Schema = mongoose.Schema;
const VendorSchema = new Schema(
  {
    Owner: {
      // I created the link between user id  and the vendor collection
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the USER MODEL
      required: true,
      unique: true, // this helped me ensure a user cant be assigned 2 restaurants
    },
    CoverImage: {
      type: String,
      default: "",
    },
    RestaurantName: {
      type: String,
      required: true,
      max: 50,
      min: 10,
    },
    City: {
      // to enable us track if we are operating in the vendors city
      type: String,
      required: true,
      enum: ["Abuja", "Port-Harcourt", "Lagos"], // This will contain the list of cities created in cities controller by admin
    },

    Address: {
      type: String,
      required: true,
    },
    Status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
    },
    IsActive: {
      // to help admin activate their account or block it
      type: Boolean,
      default: false,
    },
    IsOnline: {
      // to help track when user turns on the app and when they go off the app
      type: Boolean,
      default: false,
    },
    OpenTime: {
      type: String,
      required: true,
    },
    CloseTime: {
      type: String,
      required: true,
    },
    DeliveryTime: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);
const Vendors = mongoose.model("Vendors", VendorSchema);
export default Vendors;

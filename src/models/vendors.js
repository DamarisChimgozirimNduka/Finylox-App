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
      max:50,
      min:10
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

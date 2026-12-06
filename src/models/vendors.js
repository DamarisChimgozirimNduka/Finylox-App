import mongoose from "mongoose";
const Schema = mongoose.Schema;
const VendorSchema = new Schema(
  {
    Owner: {
      // to create the link between user id  and the vendor collection
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    RestaurantName: {
      type: String,
      required: true,
    },
    Address: {
      type: String,
      required: true,
    },
    Status: {
      type: String,
      required: true,
      enum: ["Pending", "Approved", "Rejected"],
    },
  },
  { timestamps: true },
);
const Vendors = mongoose.model("Vendors", VendorSchema);
export default Vendors;

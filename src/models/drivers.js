import mongoose from "mongoose";
const Schema = mongoose.Schema;
const DriversSchema = new Schema(
  {
    Owner: {
      // I created the link between user id  and the Driver Collection
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the USER MODEL
      required: true,
      unique: true, // this helped me ensure a user cant own 2 drivers account
    },
    PassPort: {
      type: String,
      default: "",
      unique: true,
    },
    HomeAddress: {
      type: String,
      required: true,
      unique: true,
    },
    City: {
      // to enable us track if we are operating in the drivers city
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cities",
      required: true,
    },
    DriverLicensePic: {
      type: String,
      required: true,
      unique: true,
    },
    LicenseNumber: {
      type: String,
      required: true,
      unique: true,
    },
    NinNumber: {
      type: String,
      required: true,
      unique: true,
    },
    NinPic: {
      type: String,
      required: true,
      unique: true,
    },
    VehicleType: {
      type: String,
      required: true,
      enum: ["Bike", "Bicycle", "Car"],
    },
    VehicleModel: {
      type: String,
      required: true,
    },
    PlateNumber: {
      type: String,
      required: true,
      unique: true,
    },
    VehicleColor: {
      type: String,
      required: true,
    },
    VehicleImage: {
      type: String,
      required: true,
    },
    EmergencyContactName: {
      type: String,
      required: true,
    },
    EmergencyContactNumber: {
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
    IsOnline: {
      // to help track when driver turns on the app and when they go off the app
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);
const Drivers = mongoose.model("Drivers", DriversSchema);
export default Drivers;

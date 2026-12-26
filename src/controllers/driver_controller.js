import Drivers from "../models/drivers.js";
import Cities from "../models/cities.js";
import { SendDriverEmail } from "../utils/email.js";
import User from "../models/user.js";

export class DriverController {
  static async applyDriver(req, res, next) {
    const user = req.currentUser;
    const {
      HomeAddress,
      City,
      LicenseNumber,
      NinNumber,
      VehicleType,
      VehicleModel,
      PlateNumber,
      VehicleColor,
      EmergencyContactName,
      EmergencyContactNumber,
    } = req.body;
    const { PassPort, DriverLicensePic, NinPic, VehicleImage } = req.files || {}; //CAUSE ITS MORE THAN ONE UPLOAD
    try {
      if (!user) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }
      if (!PassPort || !DriverLicensePic || !NinPic || !VehicleImage) {
        return res.status(400).json({
          message: "All documents must be Uploaded",
        });
      }
      // verify that the citiy is a city we are oprating in
      const city = await Cities.findById(req.body.City);
      if (!city) {
        return res.status(400).json({
          message: "Please Select a Verified City",
        });
      }

      const driverStatus = await Drivers.findOne({ Owner: user.id });
      // checking if the user has applied at all before if no create
      if (driverStatus) {
        if (driverStatus.Status === "Pending") {
          return res.status(400).json({
            message: `You already have a pending applicaton,
          Please wait for review before you can Re-Apply`,
          });
        }
        if (driverStatus.Status === "Approved") {
          return res.status(409).json({
            message: `${user.name} has already been approved as a driver.
          You cant apply more than once`,
          });
        }
        await Drivers.deleteOne({ _id: driverStatus._id }); //if status is reject delete the applicatin and allow reapplication
      }
      const newDriver = await Drivers.create({
        Owner: user.id,
        PassPort: PassPort?.[0]?.path,
        HomeAddress: HomeAddress,
        City: City,
        DriverLicensePic: DriverLicensePic?.[0]?.path,
        LicenseNumber: LicenseNumber,
        NinNumber: NinNumber,
        NinPic: NinPic?.[0]?.path,
        VehicleType: VehicleType,
        VehicleModel: VehicleModel,
        PlateNumber: PlateNumber,
        VehicleColor: VehicleColor,
        VehicleImage: VehicleImage?.[0]?.path,
        EmergencyContactName: EmergencyContactName,
        EmergencyContactNumber: EmergencyContactNumber,
        Status: "Pending",
      });
      if (!newDriver) {
        return res.status(400).json({
          message: "Application Failed",
        });
      }
      await SendDriverEmail({
        Username: user.name,
        LicenseNumber: LicenseNumber,
        VehicleModel: VehicleModel,
        VehicleType: VehicleType,
        PlateNumber: PlateNumber,
        toEmail: user.emailaddress,
        type: "pendingDriverEmail",
      });
      return res.status(201).json({
        message: "Application Sent Check Your Mail",
      });
    } catch (error) {
      next(error);
    }
  }
  static async getdriverProfile(req, res, next) {
    const user = req.currentUser;
    try {
      if (!user) {
        return res.status(401).json({
          message: "Unauthorized User",
        });
      }
      const profile = await Drivers.findOne({ Owner: user.id })
        .populate(
          "Owner", // populate is used to query what we want to get from user collection that is linked to the owner in driver schema
          "name phonenumber emailaddress", // this are the details i want to get from the user collection
        )
        .populate("City", "name");
      if (!profile) {
        return res.status(404).json({
          message: "Driver Profile not found",
        });
      }
      return res.status(200).json({
        name: profile.Owner.name,
        phonenumber: profile.Owner.phonenumber,
        emailaddress: profile.Owner.emailaddress,
        HomeAddress: profile.HomeAddress,
        City: profile.City,
        DriverLicensePic: profile.DriverLicensePic,
        LicenseNumber: profile.LicenseNumber,
        NinNumber: profile.NinNumber,
        NinPic: profile.NinPic,
        VehicleType: profile.VehicleType,
        VehicleModel: profile.VehicleModel,
        PlateNumber: profile.PlateNumber,
        VehicleColor: profile.VehicleColor,
        VehicleImage: profile.VehicleImage,
        EmergencyContactName: profile.EmergencyContactName,
        EmergencyContactNumber: profile.EmergencyContactNumber,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateDriverProfile(req, res, next) {
    const user = req.currentUser;
    if (!user) {
      return res.status(401).json({
        message: "UnAuthorized User",
      });
    }
    const {
      newHomeAddress,
      newCity,
      newLicenseNumber,
      newNinNumber,
      newVehicleType,
      newVehicleModel,
      newPlateNumber,
      newVehicleColor,
      newEmergencyContactName,
      newEmergencyContactNumber,
    } = req.body;

    try {
      const data = {};
      if (newHomeAddress) {
        data.HomeAddress = newHomeAddress;
      }
      if (newCity) {
        data.City = newCity;
      }
      if (newLicenseNumber) {
        data.LicenseNumber = newLicenseNumber;
      }
      if (newNinNumber) {
        data.NinNumber = newNinNumber;
      }
      if (newVehicleType) {
        data.VehicleType = newVehicleType;
      }
      if (newVehicleModel) {
        data.VehicleModel = newVehicleModel;
      }
      if (newPlateNumber) {
        data.PlateNumber = newPlateNumber;
      }
      if (newVehicleColor) {
        data.VehicleColor = newVehicleColor;
      }
      if (newEmergencyContactName) {
        data.EmergencyContactName = newEmergencyContactName;
      }
      if (newEmergencyContactNumber) {
        data.EmergencyContactNumber = newEmergencyContactNumber;
      }
      if (req.files?.newPassPort) {
        data.PassPort = req.files.newPassPort[0].path;
      }
      if (req.files?.newDriverLicensePic) {
        data.DriverLicensePic = req.files.newDriverLicensePic[0].path;
      }
      if (req.files?.newNinPic) {
        data.NinPic = req.files.newNinPic[0].path;
      }
      if (req.files.newVehicleImage) {
        data.VehicleImage = req.files.newVehicleImage[0].path;
      }
      const UpdatedDriverProfile = await Drivers.findOneAndUpdate(
        { Owner: user.id },
        {
          $set: { data },
        },
        {
          returnDocument: "after",
        },
      );
      if (UpdatedDriverProfile) {
        return res.status(200).json({
          message: "Driver Profile Updated",
          UpdatedDriverProfile: UpdatedDriverProfile,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  static async deleteDriveracc(req, res, next) {
    // D IN CRUD
    const user = req.currentUser;
    try {
      const deleteAccount = await Drivers.findOneAndDelete({ Owner: user.id }); // delete only takes the id query
      if (!deleteAccount) {
        return res.status(400).json({
          message: "User not found",
        });
      }
      await User.findByIdAndUpdate(
        user.id,
        {
          $set: { Role: "Customer" },
        },
        { returnDocument: "after" },
      );
      return res.status(200).json({
        message: "Account  Deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

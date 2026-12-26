import Drivers from "../models/drivers.js";
import User from "../models/user.js";
import Vendors from "../models/vendors.js";
import { SendVendorEmail, SendDriverEmail } from "../utils/email.js";
export class AdminControl {
  static async AdminGetAllPendingDrivers(req, res, next) {
    try {
      const pendingDrivers = await Drivers.find({ Status: "Pending" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL PENDING DRIVERS FETCHED",
        count: pendingDrivers.length,
        data: pendingDrivers,
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminGetAllPendingVendors(req, res, next) {
    try {
      const pendingVendors = await Vendors.find({ Status: "Pending" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL PENDING VENDORS FETCHED",
        count: pendingVendors.length,
        data: pendingVendors,
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminGetAllApprovedDrivers(req, res, next) {
    try {
      const approvedDrivers = await Drivers.find({ Status: "Approved" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL APPROVED DRIVERS FETCHED",
        count: approvedDrivers.length,
        data: approvedDrivers,
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminGetAllApprovedVendors(req, res, next) {
    try {
      const approvedVendors = await Vendors.find({ Status: "Approved" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL APPROVED VENDORS FETCHED",
        count: approvedVendors.length,
        data: approvedVendors,
      });
    } catch (error) {
      next(error);
    }
  }
  static async AdminGetAllRejectedVendors(req, res, next) {
    try {
      const rejectedVendors = await Vendors.find({ Status: "Rejected" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL REJECTED VENDORS FETCHED",
        count: rejectedVendors.length,
        data: rejectedVendors,
      });
    } catch (error) {
      next(error);
    }
  }
  static async AdminGetAllRejectedDrivers(req, res, next) {
    try {
      const rejectedDrivers = await Drivers.find({ Status: "Rejected" })
        .select("-password") // means it should not display the password hence the minus sign amd it should return everyother detail in the database
        .sort({ createdAt: 1 }); // means show me from the oldest applicant to the newest applicant and -1 means vice versa
      return res.status(200).json({
        success: true,
        message: "ALL REJECTED DRIVERS FETCHED",
        count: rejectedDrivers.length,
        data: rejectedDrivers,
      });
    } catch (error) {
      next(error);
    }
  }
  static async AdminApproveVendors(req, res, next) {
    try {
      const profile = await Vendors.findById(req.params.id);
      if (!profile) {
        return res.status(404).json({
          message: "Vendor Profile not found",
        });
      }
      if (profile.Status !== "Pending") {
        return res.status(400).json({
          message: "User has been Processed",
        });
      }
      const user = await User.findById(profile.Owner);
      if (!user) {
        return res.status(404).json({
          message: "User Account not found",
        });
      }

      await User.findByIdAndUpdate(
        user._id,
        { $set: { Role: "Vendor" } },
        { returnDocument: "after" },
      );
      await Vendors.findByIdAndUpdate(
        profile._id,
        { $set: { Status: "Approved", isActive: true } },
        { returnDocument: "after" },
      );
      await SendVendorEmail({
        Username: user.name,
        Businessname: profile.RestaurantName,
        toEmail: user.emailaddress,
        type: "approvedVendorEmail",
      });
      return res.status(200).json({
        success: true,
        message: "Vendor Approved Successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminApproveDrivers(req, res, next) {
    try {
      const profile = await Drivers.findById(req.params.id);
      if (!profile) {
        return res.status(404).json({
          message: "Drivers Profile not found",
        });
      }
      if (profile.Status !== "Pending") {
        return res.status(400).json({
          message: "User has been Processed",
        });
      }
      const user = await User.findById(profile.Owner);
      if (!user) {
        return res.status(404).json({
          message: "User Account not found",
        });
      }

      await User.findByIdAndUpdate(
        user._id,
        { $set: { Role: "Rider" } },
        { returnDocument: "after" },
      );
      await Drivers.findByIdAndUpdate(
        profile._id,
        { $set: { Status: "Approved", isActive: true } },
        { returnDocument: "after" },
      );
      await SendDriverEmail({
        Username: user.name,
        LicenseNumber: profile.LicenseNumber,
        VehicleModel: profile.VehicleModel,
        PlateNumber: profile.PlateNumber,
        toEmail: user.emailaddress,
        type: "approvedDriverEmail",
      });
      return res.status(200).json({
        success: true,
        message: "Driver Approved Successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminRejectDrivers(req, res, next) {
    try {
      const profile = await Drivers.findById(req.params.id);
      if (!profile) {
        return res.status(404).json({
          message: "Drivers Profile not found",
        });
      }
      if (profile.Status !== "Pending") {
        return res.status(400).json({
          message: "User has been Processed",
        });
      }
      const user = await User.findById(profile.Owner);
      if (!user) {
        return res.status(404).json({
          message: "User Account not found",
        });
      }

      await Drivers.findByIdAndUpdate(
        profile._id,
        { $set: { Status: "Rejected" } },
        { returnDocument: "after" },
      );
      await SendDriverEmail({
        Username: user.name,
        LicenseNumber: profile.LicenseNumber,
        VehicleModel: profile.VehicleModel,
        PlateNumber: profile.PlateNumber,
        toEmail: user.emailaddress,
        type: "rejectedDriverEmail",
      });
      return res.status(200).json({
        success: true,
        message: "Driver Rejected Successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  static async AdminRejectVendors(req, res, next) {
    try {
      const profile = await Vendors.findById(req.params.id);
      if (!profile) {
        return res.status(404).json({
          message: "Vendor Profile not found",
        });
      }
      if (profile.Status !== "Pending") {
        return res.status(400).json({
          message: "User has been Processed",
        });
      }
      const user = await User.findById(profile.Owner);
      if (!user) {
        return res.status(404).json({
          message: "User Account not found",
        });
      }

      await Vendors.findByIdAndUpdate(
        profile._id,
        { $set: { Status: "Rejected" } },
        { returnDocument: "after" },
      );
      await SendDriverEmail({
        Username: user.name,
        LicenseNumber: profile.LicenseNumber,
        VehicleModel: profile.VehicleModel,
        PlateNumber: profile.PlateNumber,
        toEmail: user.emailaddress,
        type: "rejectedVendorEmail",
      });
      return res.status(200).json({
        success: true,
        message: "Vendor Rejected Successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

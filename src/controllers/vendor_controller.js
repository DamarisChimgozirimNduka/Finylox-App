import Cities from "../models/cities.js";
import User from "../models/user.js";
import Vendors from "../models/vendors.js";
import { SendVendorEmail } from "../utils/email.js";

export class VendorController {
  static async applyVendor(req, res, next) {
    // C IN CRUD
    const user = req.currentUser;
    const {
      Businessname,
      restaurantAddress,
      city,
      openTime,
      closeTime,
      deliveryTime,
    } = req.body;
    try {
      // checking if the user token is verified incase of hackers
      if (!user) {
        return res.status(404).json({
          message: "Not authorized",
        });
      }
      // verify that the city is one we are oprating in
      const cities = await Cities.findById(req.body.city);
      if (!cities) {
        return res.status(400).json({
          message: "Please Select a Verified City",
        });
      }
      const vendorStatus = await Vendors.findOne({ owner: user.id });
      // checking if the user has applied at all before if no create
      if (vendorStatus) {
        if (vendorStatus.Status === "Pending") {
          return res.status(400).json({
            message: `You already have a pending applicaton for ${vendorStatus.RestaurantName},
          Please wait for review before you can apply`,
          });
        }
        if (vendorStatus.Status === "Approved") {
          return res.status(400).json({
            message: `Your business ${vendorStatus.RestaurantName} has already been approved.
          You cant register more than one business`,
          });
        }
        await Vendors.deleteOne({ _id: vendorStatus._id });
      }
      const newVendor = await Vendors.create({
        Owner: user.id,
        RestaurantName: Businessname,
        Address: restaurantAddress,
        City: city,
        Status: "Pending",
        OpenTime: openTime,
        CloseTime: closeTime,
        DeliveryTime: deliveryTime,
      });
      if (!newVendor) {
        return res.status(400).json({
          message: "Application Failed",
        });
      }
      await SendVendorEmail({
        Username: user.name,
        Businessname: Businessname,
        toEmail: user.emailaddress,
        type: "pendingVendorEmail",
      });
      return res.status(201).json({
        message: "APPLICATION SENT CHECK MAIL FOR CONFIRMATION",
        vendor: newVendor,
      });
    } catch (error) {
      next(error);
    }
  }
  static async vendorProfile(req, res, next) {
    //this is R in CRUD
    // I want the vendor profile to also contain details from the user collection
    const user = req.currentUser; // user details
    if (!user || Vendors.Status !== "Approved") {
      return res.status(401).json({
        message: "USER NOT AUTHORIZED",
      });
    }
    try {
      const fullprofile = await Vendors.findOne({ Owner: user.id }).populate(
        "Owner", // populate is used to query what we want to get from user collection that is linked to the owner in vendor schema
        "name phonenumber emailaddress", // this are the details i want to get from the user collection
      );
      if (!fullprofile) {
        return res.status(404).json({
          message: "Vendor Profile not found",
        });
      }
      return res.status(200).json({
        name: fullprofile.Owner.name,
        phonenumber: fullprofile.Owner.phonenumber,
        emailaddress: fullprofile.Owner.emailaddress,
        RestaurantName: fullprofile.RestaurantName,
        Address: fullprofile.Address,
        OpenTime: fullprofile.OpenTime,
        CloseTime: fullprofile.CloseTime,
        DeliveryTime: fullprofile.DeliveryTime,
        CoverImage: fullprofile.CoverImage,
      });
    } catch (error) {
      next(error);
    }
  }
  static async updateVendorProfile(req, res, next) {
    // u in CRUD
    const user = req.currentUser;
    const {
      newBusinessName,
      newrestaurantAddress,
      newOpenTime,
      newCloseTime,
      newDeliveryTime,
    } = req.body;
    if (!user) {
      return res.status(404).json({
        message: "USER NOT AUTHORIZED",
      });
    }
    try {
      const getData = {};

      if (newBusinessName) {
        getData.RestaurantName = newBusinessName;
      }

      if (newrestaurantAddress) {
        getData.Address = newrestaurantAddress;
      }

      if (newOpenTime) {
        getData.OpenTime = newOpenTime;
      }
      if (newCloseTime) {
        getData.CloseTime = newCloseTime;
      }
      if (newDeliveryTime) {
        getData.DeliveryTime = newDeliveryTime;
      }

      const updateProfile = await Vendors.findOneAndUpdate(
        { Owner: user.id },
        {
          $set: getdata,
        },
        { returnDocument: "after" },
      );
      if (updateProfile) {
        return res.status(200).json({
          message: "Profile Updated",
          updateProfile: updateProfile,
        });
      }
      return res.status(400).json({
        message: "Profile failed to update",
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteVendoracc(req, res, next) {
    // D IN CRUD
    const user = req.currentUser;
    try {
      const deleteAccount = await Vendors.findOneAndDelete({ Owner: user.id }); // delete only takes the id query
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
      return res.status(400).json({
        message: "Account  Deleted",
      });
    } catch (error) {
      next(error);
    }
  }
  static async uploadCoverImage(req, res, next) {
    const CoverImage = req.file;
    const user = req.currentUser;
    try {
      if (!user) {
        return res.status(401).json({
          message: "NOT AUTHORIZED USER",
        });
      }
      if (!CoverImage) {
        // user didnt upload anything
        return res.status(400).json({
          message: "No file Upload",
        });
      }
      const imageCover = await Vendors.findOneAndUpdate(
        { Owner: user.id },
        {
          $set: { CoverImage: CoverImage.path },
        },
        { returnDocument: "after" },
      );
      if (!imageCover) {
        return res.status(500).json({
          // server didnt get the upload file
          message: "Picture not uploaded",
        });
      }
      return res.status(200).json({
        message: "CoverImage Updated",
        imageCover: imageCover,
      });
    } catch (error) {
      next(error);
    }
  }
}

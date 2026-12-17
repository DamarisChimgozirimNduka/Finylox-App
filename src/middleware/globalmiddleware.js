import { validationResult } from "express-validator";
import { verifyToken } from "../utils/jwtvalid.js";
import Vendors from "../models/vendors.js";
import Drivers from "../models/drivers.js";
export class GlobalMiddleware {
  static error(req, res, next) {
    const errors = validationResult(req); // this is used to initialize the validators assigned to the functions
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    } else {
      next();
    }
  }

  static auth(req, res, next) {
    /* this is used to validate user to move from page to page in website or app
            and carry out operations in the site or app.
            it is used for verifying user token.
            */
    const header = req.headers.authorization;
    if (!header) {
      return res.status(401).json({
        message: "NOT AUTHORIZED",
      });
    }
    const token = header.split(" ")[1]; // we are tring to split the text bearer from the token to avoid error there should be space ' here '
    try {
      const verify = verifyToken(token); // carrying out token verification and knowning if it has expired
      req.currentUser = verify; // saving the details in verify into variable req.currentUser e.g of destructuring
      next();
    } catch (err) {
      console.log(err);
      return res.status(401).json({
        message: "INVALID TOKEN OR TOKEN EXPIRED",
      });
    }
  }
  static async banner(req, res, next) {
    try {
      const user = req.currentUser;

      if (!user || user.Role !== "Admin") {
        return res.status(401).json({
          message: "Unauthorized User - Only admin can create banner",
        });
      }
      next();
    } catch (error) {
      next(error);
    }
  }
  static async cities(req, res, next) {
    try {
      const user = req.currentUser;

      if (!user || user.Role !== "Admin") {
        return res.status(403).json({
          message: "Unauthorized User - Only admin can create Cities",
        });
      }
      next();
    } catch (error) {
      next(error);
    }
  }
  static async VendorAuth(req, res, next) {
    try {
      const user = req.currentUser;
      // verifying user is registered and role is vendor
      if (!user || user.Role !== "Vendor") {
        return res.status(403).json({
          message: "Unauthorized User - Your not a registered user",
        });
      }
      // verifying they are a registered vendor and if they have been approved by the admin
      const vendor = await Vendors.findOne({ Owner: user.id });
      if (!vendor || vendor.Status !== "Approved") {
        return res.status(403).json({
          message: "Unauthorized Vendor - Your not a registered Vendor",
        });
      }
      next();
    } catch (error) {
      next(error);
    }
  }
  static async DriverAuth(req, res, next) {
    try {
      const user = req.currentUser;
      // verifying user is registered and role is vendor
      if (!user || user.Role !== "Driver") {
        return res.status(403).json({
          message: "Unauthorized User - Your not a registered user",
        });
      }
      // verifying they are a registered vendor and if they have been approved by the admin
      const driver = await Drivers.findOne({ Owner: user.id });
      if (!driver || driver.Status !== "Approved") {
        return res.status(403).json({
          message: "Unauthorized Vendor - Your not a registered Vendor",
        });
      }
      next();
    } catch (error) {
      next(error);
    }
  }
}

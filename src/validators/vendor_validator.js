import { body } from "express-validator";
import Vendors from "../models/vendors.js";

export class VendorValidator {
  static Vendorapply() {
    return [
      body("Businessname")
        .notEmpty()
        .withMessage("Cant be empty")
        .bail() // so it still cant query the database. used when custom check is involved
        .isString()
        .custom(async (value) => {
          /* iam tring to check the business name if its already in use 
          so i am checking the database if the businessname put by the person has already been registered */
          const existingname = await Vendors.findOne({
            RestaurantName: {
              $regex: `^${value}$`, // this is used to make it scase insensitive as eg sosofood will be same as SOSO FOODS
              $options: "i",
            },
          });

          if (existingname) {
            throw new Error("This Business-Name already exists");
          }
          return true;
        }),
      body("restaurantAddress").trim().notEmpty().withMessage("Cant be Empty"),
      body("openTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("OpenTime must be in this format 8:00am");
          }
          return true;
        }),
      body("closeTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("CloseTime must be in this format");
          }
          return true;
        }),
      ,
      body("deliveryTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("DeliveryTime must be in this format 8:00am");
          }
          return true;
        }),
    ];
  }
  static updateVendorprofile() {
    return [
      body("newBusinessname")
        .notEmpty()
        .withMessage("Cant be empty")
        .bail() // so it still cant query the database. used when custom check is involved
        .isString()
        .custom(async (value) => {
          /* iam tring to check the business name if its already in use 
          so i am checking the database if the businessname put by the person has already been registered */
          const existingname = await Vendors.findOne({
            RestaurantName: {
              $regex: `^${value}$`, // this is used to make it scase insensitive as eg sosofood will be same as SOSO FOODS
              $options: "i",
            },
          });

          if (existingname) {
            throw new Error("This Business-Name already exists");
          }
          return true;
        }),
      body("newrestaurantAddress")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty"),
      body("newOpenTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("OpenTime must be in this format 8:00am");
          }
          return true;
        }),
      body("newCloseTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("CloseTime must be in this format");
          }
          return true;
        }),
      ,
      body("newDeliveryTime")
        .trim()
        .notEmpty()
        .withMessage("Cant be Empty")
        .custom(async (value) => {
          /* I am making sure that the time comes in this format */
          if (!/^\d{1,2}:\d{2}(am|pm)$/.test(value)) {
            throw new Error("DeliveryTime must be in this format 8:00am");
          }
          return true;
        }),
    ];
  }
}

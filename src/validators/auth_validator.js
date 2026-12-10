import { body } from "express-validator";
import User from "../models/user.js";
/**.notempty() should always be either the first but second when .trim() is involved */
export class UserValidator {
  static SignUp() {
    return [
      body("name")
        .trim()
        .notEmpty()
        .withMessage("NAME IS REQUIRED ")
        .isString()
        .withMessage(" must be a text"),

      body("phonenumber")
        .notEmpty()
        .withMessage("Phone Number is required")
        .isNumeric()
        .isLength({ min: 11, max: 11 }),

      body("emailaddress")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail()
        .custom(async (value) => {
          /* iam tring to check the email if its already in use 
                so i am checking the database if the emai put by the person has already been registered */
          const existingUser = await User.findOne({ emailaddress: value });

          if (existingUser) {
            throw new Error("Email already exists");
          }
          return true;
        }),

      body("password")
        .trim()
        .notEmpty()
        .withMessage("password is required")
        .isLength({ min: 10 })
        .withMessage("password must be above 10"),
    ];
  }
  /**creating the email verification function */
  static verifySignupEmailotp() {
    return [
      body("emailaddress")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail(),

      body("otp")
        .isNumeric()
        .notEmpty()
        .withMessage("otp code is required")
        .isLength({ min: 6 })
        .withMessage("OTP MUST BE 6 DIGITS"),
    ];
  }

  static Login() {
    return [
      body("emailaddress")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail(),

      body("password")
        .trim()
        .notEmpty()
        .withMessage("password is required")
        .isLength({ min: 10 })
        .withMessage("password must be above 10"),
    ];
  }

  static verifyLoginEmailotp() {
    return [
      body("emailaddress")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail(),

      body("otp")
        .notEmpty()
        .withMessage("otp code is required")
        .isNumeric()
        .isLength({ min: 6 })
        .withMessage("OTP MUST BE 6 DIGITS"),
    ];
  }

  static forgotpassword() {
    return [
      body("emailaddress")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail(),
    ];
  }

  static Resetpassword() {
    return [
      body("emailaddress")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail(),

      body("otp")
        .notEmpty()
        .withMessage("otp code is required")
        .isNumeric()
        .isLength({ min: 6 })
        .withMessage("OTP MUST BE 6 DIGITS"),

      body("NewPassword")
        .trim()
        .notEmpty()
        .withMessage("New Password is required")
        .isLength({ min: 10 })
        .withMessage("password must be above 10"),

      body("ConfirmNewPassword")
        .trim()
        .notEmpty()
        .withMessage("New Password is required")
        .isLength({ min: 10 })
        .withMessage("password must be above 10")
        .custom((value, { req }) => {
          if (value !== req.body.NewPassword) {
            throw new Error("Passwords doesnt match");
          }
          return true;
        }),
    ];
  }

  static UpdateUserProfile() {
    return [
      // optional should always be the first check
      body("Newname")
        .optional() // meaning it mustnt be filled as user may not want to change the name
        .trim()
        .isString()
        .withMessage(" must be a text"),

      body("Newphonenumber").optional().trim().isLength({ max: 11, min: 11 }),
    ];
  }

  static UpdateEmail() {
    return [
      body("Newemailaddress")
        .optional()
        .isEmail()
        .withMessage("Must be a valid email address")
        .normalizeEmail()
        .trim()
        .custom(async (value, { req }) => {
          /* iam tring to check the email if its already in use 
                so i am checking the database if the emai put by the person has already been registered 
                and denoting that if its same email repeated let it pass but if a diff email but a diff user
                has already registered with that email then it should throw the error */
          const existingUser = await User.findOne({ emailaddress: value });

          if (
            existingUser &&
            existingUser._id.toString() !== req.currentUser.id
          ) {
            throw new Error("A user with this email already exist");
          }
          return true;
        }),
    ];
  }
  static UpdateUserPassword() {
    return [
      body("CurrentPassword")
        .trim()
        .optional()
        .isLength({ min: 10 })
        .withMessage("password must be above 10"),

      body("NewPassword")
        .trim()
        .optional()
        .isLength({ min: 10 })
        .withMessage("password must be above 10"),

      body("ConfirmNewPassword")
        .trim()
        .optional()
        .isLength({ min: 10 })
        .withMessage("password must be above 10")
        .custom((value, { req }) => {
          if (value !== req.body.NewPassword) {
            throw new Error("Passwords doesnt match");
          }
          return true;
        }),
    ];
  }
}

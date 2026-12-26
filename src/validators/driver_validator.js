import { body } from "express-validator";

export class DriverValidator {
  static applyDriver() {
    return [
      body("HomeAddress")
        .trim()
        .notEmpty()
        .withMessage("HomeAddress is required"),

      body("LicenseNumber")
        .trim()
        .notEmpty()
        .withMessage("LicenseNumber is required")
        .isAlphanumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("LicenseNumber must be 11 digits"),

      body("NinNumber")
        .trim()
        .notEmpty()
        .withMessage("NINNumber is required")
        .isNumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("NinNumber must be 11 digits"),

      body("VehicleType")
        .trim()
        .notEmpty()
        .withMessage("VehicleType is required"),

      body("VehicleModel")
        .trim()
        .notEmpty()
        .withMessage("VehicleModel is required"),

      body("PlateNumber")
        .trim()
        .notEmpty()
        .withMessage("PlateNumber is required")
        .isAlphanumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("PlateNumber must be 11 digits"),

      body("VehicleColor")
        .trim()
        .notEmpty()
        .withMessage("VehicleColor is required"),

      body("EmergencyContactName")
        .trim()
        .notEmpty()
        .withMessage("EmergencyContactName is required"),

      body("EmergencyContactNumber")
        .trim()
        .notEmpty()
        .isNumeric()
        .withMessage(" EmergencyContactNumber is required"),
    ];
  }

  static updateDriver() {
    return [
      body("newHomeAddress")
        .trim()
        .notEmpty()
        .withMessage("newHomeAddress is required"),

      body("newLicenseNumber")
        .trim()
        .notEmpty()
        .withMessage("newLicenseNumber is required")
        .isAlphanumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("newLicenseNumber must be 11 digits"),

      body("newNinNumber")
        .trim()
        .notEmpty()
        .withMessage("newNINNumber is required")
        .isNumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("newNinNumber must be 11 digits"),

      body("newVehicleType")
        .trim()
        .notEmpty()
        .withMessage("newVehicleType is required"),

      body("newVehicleModel")
        .trim()
        .notEmpty()
        .withMessage("newVehicleModel is required"),

      body("newPlateNumber")
        .trim()
        .notEmpty()
        .withMessage("PlateNumber is required")
        .isAlphanumeric()
        .isLength({ min: 11, max: 11 })
        .withMessage("newPlateNumber must be 11 digits"),

      body("newVehicleColor")
        .trim()
        .notEmpty()
        .withMessage("newVehicleColor is required"),

      body("newEmergencyContactName")
        .trim()
        .notEmpty()
        .withMessage("newEmergencyContactName is required"),

      body(" newEmergencyContactNumber")
        .trim()
        .notEmpty()
        .withMessage(" newEmergencyContactNumber is required"),
    ];
  }
}

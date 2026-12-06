import { body } from "express-validator";
export class CityValidator {
  static addcities() {
    return [
      body("CityName").trim().notEmpty().withMessage("Name cant be empty"),
    ];
  }

  static updateCity() {
    return [
      body("CityName").trim().notEmpty().withMessage("Name cant be empty"),
    ];
  }
}

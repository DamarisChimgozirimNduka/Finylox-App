import Cities from "../models/cities.js";
import { findlatandlong } from "../utils/locationapi.js";

export class CityController {
  static async addCity(req, res, next) {
    const CityName = req.body.CityName;
    try {
      const getcordinates = await findlatandlong(CityName);
      if (!getcordinates) {
        return res.status(404).json({ message: "CITY DOESNT EXIST" });
      }
      const newCity = await Cities.create({
        cityname: CityName,
        longitude: getcordinates.longitude,
        latitude: getcordinates.latitude,
      });
      if (!newCity) {
        return res.status(400).json({ message: "CITY NOT CREATED" });
      }
      return res
        .status(201)
        .json({ message: "CITY CREATED SUCCESSFULLY", newCity: newCity });
    } catch (error) {
      next(error);
    }
  }

  static async getCities(req, res, next) {
    try {
      const Allcities = await Cities.find({});
      if (Allcities.length === 0) {
        // since we are returning arrays hence.length
        return res.status(400).json({ message: "No Cities Fetched" });
      } else {
        return res.status(200).json({
          message: "CITIES FETCHED SUCCESSFULLY",
          Allcities: Allcities,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  static async updateCities(req, res, next) {
    // what we need to update here is if the cities is active or not
    try {
      const updatedCities = await Cities.findByIdAndUpdate(
        req.params.id,
        {
          $set: { status: "Offline" },
        },
        { returnDocument: "after" },
      );
      if (!updatedCities) {
        return res.status(404).json({
          message: "Status not changed",
        });
      }
      {
        return res
          .status(200)
          .json({ message: "Status changed", data: updatedCities });
      }
    } catch (error) {
      next(error);
    }
  }

  static async deleteCities(req, res, next) {
    try {
      const deletedCities = await Cities.findByIdAndDelete(req.params.id);
      if (!deletedCities) {
        return res.status(404).json({
          message: "City not Deleted",
        });
      }
      return res.status(200).json({
        message: "Cities Deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

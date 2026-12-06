import { Router } from "express";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";
import { CityValidator } from "../validators/cities_validator.js";
import { CityController } from "../controllers/cities_controller.js";

class CitiesRoutes {
  router;
  constructor() {
    this.router = Router();
    this.getRoutes();
    this.putRoutes();
    this.postRoutes();
    this.deleteRoutes();
    this.patchRoutes();
  }

  getRoutes() {
    this.router.get(
      "/getCities",
      GlobalMiddleware.auth,
      GlobalMiddleware.cities,
      CityController.getCities,
    );
  }
  putRoutes() {}
  postRoutes() {
    this.router.post(
      "/addCities",
      GlobalMiddleware.auth,
      GlobalMiddleware.cities,
      CityValidator.addcities(),
      GlobalMiddleware.error,
      CityController.addCity,
    );
  }
  deleteRoutes() {
    this.router.delete(
      "/deletCities:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.cities,
      CityController.deleteCities,
    );
  }
  patchRoutes() {
    this.router.patch(
      "/updateCities:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.cities,
      CityValidator.updateCity(),
      GlobalMiddleware.error,
      CityController.updateCities,
    );
  }
}
export default new CitiesRoutes().router;

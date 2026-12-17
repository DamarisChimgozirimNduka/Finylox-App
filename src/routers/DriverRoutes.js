import { Router } from "express";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";
import { DriverController } from "../controllers/driver_controller.js";
import { DriverValidator } from "../validators/driver_validator.js";
import { UploadPic } from "../middleware/multer.js";

class DriverRoutes {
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
      "/getdriverProfile",
      GlobalMiddleware.auth,
      GlobalMiddleware.DriverAuth,
      DriverController.applyDriver,
    );
  }
  putRoutes() {}
  postRoutes() {
    this.router.post(
      "/applyDriver",
      GlobalMiddleware.auth,
      GlobalMiddleware.DriverAuth,
      UploadPic.fields([
        { name: "PassPort", maxCount: 1 },
        { name: "DriverLicensePic", maxCount: 1 },
        { name: "NinPic", maxCount: 1 },
        { name: "VehicleImage", maxCount: 1 },
      ]),
      DriverValidator.applyDriver(),
      GlobalMiddleware.error,
      DriverController.applyDriver,
    );
  }
  deleteRoutes() {
    this.router.delete(
      "/delete/Driverprofile",
      GlobalMiddleware.auth,
      GlobalMiddleware.DriverAuth,
      DriverController.deleteDriveracc,
    );
  }
  patchRoutes() {
    this.router.patch(
      "/Update/driverProfile",
      GlobalMiddleware.auth,
      GlobalMiddleware.DriverAuth,
      UploadPic.fields([
        { name: "newPassPort", maxCount: 1 },
        { name: "newDriverLicensePic", maxCount: 1 },
        { name: "newNinPic", maxCount: 1 },
        { name: "newVehicleImage", maxCount: 1 },
      ]),
      DriverValidator.updateDriver(),
      GlobalMiddleware.error,
      DriverController.updateDriverProfile,
    );
  }
}
export default new DriverRoutes().router;

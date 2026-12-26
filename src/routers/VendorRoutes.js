import { Router } from "express";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";
import { VendorController } from "../controllers/vendor_controller.js";
import { VendorValidator } from "../validators/vendor_validator.js";
import { UploadPic } from "../middleware/multer.js";
class VendorRoutes {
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
      "/vendorProfile",
      GlobalMiddleware.auth,
      GlobalMiddleware.VendorAuth,
      VendorController.vendorProfile,
    );
  }
  putRoutes() {}
  postRoutes() {
    this.router.post(
      "/applyVendor",
      GlobalMiddleware.auth,
      VendorValidator.Vendorapply(),
      GlobalMiddleware.error,
      VendorController.applyVendor,
    );
  }
  deleteRoutes() {
    this.router.delete(
      "/delete/vendorprofile",
      GlobalMiddleware.auth,
      GlobalMiddleware.VendorAuth,
      VendorController.deleteVendoracc,
    );
  }
  patchRoutes() {
    this.router.patch(
      "/Update/vendorprofile",
      GlobalMiddleware.auth,
      GlobalMiddleware.VendorAuth,
      VendorValidator.updateVendorprofile(),
      GlobalMiddleware.error,
      VendorController.updateVendorProfile,
    );
    this.router.patch(
      "/Upload/vendorCoverImage",
      GlobalMiddleware.auth,
      GlobalMiddleware.VendorAuth,
      UploadPic.single("CoverImage", 1),
      VendorController.updateVendorProfile,
    );
  }
}
export default new VendorRoutes().router;

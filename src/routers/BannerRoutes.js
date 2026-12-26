import { Router } from "express";
import { BannerValidator } from "../validators/banner_validator.js";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";
import { BannerController } from "../controllers/banner_controllers.js";
import { UploadPic } from "../middleware/multer.js";

class BannerRoutes {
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
    this.router.get("/", GlobalMiddleware.auth, BannerController.getBanners);
  }
  putRoutes() {}
  postRoutes() {
    this.router.post(
      "/addBanner",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      UploadPic.single("Banner"),
      BannerValidator.CreateNewBanner(),
      GlobalMiddleware.error,
      BannerController.CreateNewBanner,
    );
  }
  deleteRoutes() {
    this.router.delete(
      "/deleteBanner/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      BannerController.deleteBanner,
    );
  }
  patchRoutes() {
    this.router.patch(
      "/updateBanner/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      BannerController.updateBanners,
    );
    this.router.patch(
      "/updateImage/:id",
      GlobalMiddleware.auth,
      UploadPic.single("Banner"),
      GlobalMiddleware.Admin,
      BannerController.updateBannerImage,
    );
  }
}
export default new BannerRoutes().router;

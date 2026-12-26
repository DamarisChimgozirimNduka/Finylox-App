import { Router } from "express";
import { AdminControl } from "../controllers/admin_controllers.js";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";

class AdminRoutes {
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
      "/allPendingDrivers",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllPendingDrivers,
    );
    this.router.get(
      "/allPendingVendors",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllPendingVendors,
    );
    this.router.get(
      "/allApprovedDrivers",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllApprovedDrivers,
    );
    this.router.get(
      "/allApprovedVendors",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllApprovedVendors,
    );
    this.router.get(
      "/allrejectedDrivers",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllRejectedDrivers,
    );
    this.router.get(
      "/allrejectedVendors",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminGetAllRejectedVendors,
    );
  }
  putRoutes() {}
  postRoutes() {}
  deleteRoutes() {}
  patchRoutes() {
    this.router.patch(
      "/approveVendors/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminApproveVendors,
    );
    this.router.patch(
      "/approveDrivers/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminApproveDrivers,
    );
    this.router.patch(
      "/rejectVendors/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminRejectVendors,
    );
    this.router.patch(
      "/rejectDriver/:id",
      GlobalMiddleware.auth,
      GlobalMiddleware.Admin,
      AdminControl.AdminRejectDrivers,
    );
  }
}
export default new AdminRoutes().router;

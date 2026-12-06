import { Router } from "express";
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
    
  }
  putRoutes() {}
  postRoutes() {}
  deleteRoutes() {}
  patchRoutes() {}
}
export default new VendorRoutes().router;

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import swagger_ui from "swagger-ui-express";
import swaggerDocs from "./swagger-output.json" with { type: "json" };
import { EnvUrl } from "./environments/env.js";
import UserRouter from "./routers/UserRouter.js";
import BannerRoutes from "./routers/BannerRoutes.js";
import CitiesRoutes from "./routers/CitiesRoutes.js";
import VendorRoutes from "./routers/VendorRoutes.js";
import morgan from "morgan";
import AdminRoutes from "./routers/AdminRoutes.js";
import DriverRoutes from "./routers/DriverRoutes.js";

export class Server {
  app = express(); // initialize the express

  /*under i am stating that once server is called it should first carry out whatever function is in the constructor
    ie the setconfig and setroutes()
    WE CAN HAVE MANY CONSTRUCT FUNCTION AND FUNCTIONS INSIDE SETCONFIG OR SETROUTES
    */
  constructor() {
    this.setConfig();
    this.setRoutes();
    this.errorhandler();
    this.error404handler();
    this.connectMongodb();
    this.swaggerConfig();
  }
  /* connectmongodb is a calback function created to be in the setconfigfunction
 same as UserRoutes() was created for setroutes function*/
  connectMongodb() {
    /* app is inside the class hence the use of this.appto touch it*/
    mongoose
      .connect(EnvUrl().db_uri)
      .then((data) =>
        this.app.listen(
          3000,
          console.log("server is working and database is connected"),
        ),
      )
      .catch((error) => console.log(error));
  }

  setConfig() {
    let allowedOrigins =
      []; /*this is where i will put my frontend url to grant them access to the backend */
    this.app.use(
      cors({
        origin: allowedOrigins,
        method: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
      }),
    );

    this.app.use(express.json()); // alaways put this to enable post request properly in json its the middleware
    this.app.use(morgan("dev")); // enables logging acess time
  }

  setRoutes() {
    this.app.use("/api/user", UserRouter);
    this.app.use("/api/banner", BannerRoutes);
    this.app.use("/api/cities", CitiesRoutes);
    this.app.use("/api/vendor", VendorRoutes);
    this.app.use("/api/driver", DriverRoutes);
    this.app.use("/api/admin", AdminRoutes);
  }
  // API DOCUMENTATION FOR SWAGGER DOCS
  swaggerConfig() {
    this.app.use("/api-docs", swagger_ui.serve, swagger_ui.setup(swaggerDocs)); // to enable swagger ui express
  }

  errorhandler() {
    this.app.use((error, req, res, next) => {
      const errorStatus =
        req.errorStatus ||
        500; /* This means that if there is no error status passed then pass 500 */
      return res.status(errorStatus).json({
        message: error || "something went wrong",
      });
    });
  }

  error404handler() {
    this.app.use((req, res, next) => {
      return res.status(404).json({
        message: "Error 404 page not found",
      });
    });
  }
}

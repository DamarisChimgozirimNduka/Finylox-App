import { Router } from "express";
import { AuthController } from "../controllers/auth_controllers.js";
import { UserValidator } from "../validators/auth_validator.js";
import { GlobalMiddleware } from "../middleware/globalmiddleware.js";
import { UserController } from "../controllers/user_controllers.js";
import { UploadPic } from "../middleware/multer.js";

class UserRouter {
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
    this.router.get("/profile", GlobalMiddleware.auth, UserController.Profile);
  }

  putRoutes() {}
  postRoutes() {
    this.router.post(
      "/signup",
      UserValidator.SignUp(),
      GlobalMiddleware.error,
      AuthController.signup,
    );
    this.router.post(
      "/login",
      UserValidator.Login(),
      GlobalMiddleware.error,
      AuthController.login,
    );
    this.router.post(
      "/resendverifycode",
      AuthController.ResendverificationCode,
    );
    this.router.post(
      "/verifylogin",
      UserValidator.verifyLoginEmailotp(),
      GlobalMiddleware.error,
      AuthController.verifyLoginEmailOtp,
    );
    this.router.post(
      "/forgotpassword",
      UserValidator.forgotpassword(),
      GlobalMiddleware.error,
      AuthController.forgotpassword,
    );
    this.router.post(
      "/resetpassword/resendverifycode",
      AuthController.ResendverificationCode,
    );
    this.router.post(
      "/update/email",
      GlobalMiddleware.auth,
      UserValidator.UpdateEmail(),
      GlobalMiddleware.error,
      UserController.UpdateEmail,
    );
  }
  deleteRoutes() {
    this.router.delete(
      "/deleteAcoount",
      GlobalMiddleware.auth,
      UserController.deleteAccount,
    );
  }
  patchRoutes() {
    this.router.patch(
      "/verifysignup",
      UserValidator.verifySignupEmailotp(),
      GlobalMiddleware.error,
      AuthController.verifySignupEmailOtp,
    ); /**its in patch because we want to update a record*/
    this.router.patch(
      "/resetpassword",
      UserValidator.Resetpassword(),
      GlobalMiddleware.error,
      AuthController.Resetpassword,
    );
    this.router.patch(
      "/update/profile",
      GlobalMiddleware.auth,
      UserValidator.UpdateUserProfile(),
      GlobalMiddleware.error,
      UserController.UpdateUserProfile,
    );
    this.router.patch(
      "/update/verify-email",
      GlobalMiddleware.auth,
      UserController.VerifyEmailUpdate,
    );
    this.router.patch(
      "/update/password",
      GlobalMiddleware.auth,
      UserValidator.UpdateUserPassword(),
      GlobalMiddleware.error,
      UserController.UpdateUserPassword,
    );
    this.router.patch(
      "/upload-profilepic",
      GlobalMiddleware.auth,
      UploadPic.single("ProfilePic", 1),
      UserController.UploadProfilePic,
    );
  }
}
export default new UserRouter().router;

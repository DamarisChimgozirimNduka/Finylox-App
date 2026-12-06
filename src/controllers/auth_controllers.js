import User from "../models/user.js";
import { generateOtp } from "../utils/otpgen.js";
import { comparehashed, hashing } from "../utils/bcryhash.js";
import { generatetoken } from "../utils/jwtvalid.js";
import Tempdb from "../models/tempdb.js";
import { SendOtpEmail } from "../utils/email.js";

// here we create the functions of all the routes we attached static so the class can be accessed outside.
export class AuthController {
  static async signup(req, res, next) {
    const otp = generateOtp();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    /**means it should expire in 10 mins from the time its generated */
    console.log(otp);
    const emailaddress = req.body.emailaddress;
    const name = req.body.name;
    const phonenumber = req.body.phonenumber;
    const password = req.body.password;

    try {
      //hashing the password
      const hashed = await hashing(password);
      const hashedOtp = await hashing(otp);
      await Tempdb.deleteMany({
        emailaddress,
      }); /**checking if old files in the tempdatabase is there to delete */
      await Tempdb.create({
        /**creating the database for tempory storage */ emailaddress,
        name,
        password: hashed,
        otp: hashedOtp,
        phonenumber,
        otpExpires,
      });
      await SendOtpEmail({
        Username: name,
        otp: otp,
        toEmail: emailaddress,
        type: "Verification",
      });
      return res.status(200).json({
        message: "OTP sent to the email",
      });
    } catch (err) {
      next(err);
    }
  }

  static async verifySignupEmailOtp(req, res, next) {
    const otp = req.body.otp;
    const emailaddress = req.body.emailaddress;
    try {
      const userverified = await Tempdb.findOne({
        emailaddress: emailaddress,
        otpExpires: { $gt: Date.now() } /**gt means greater than
    so it means find the user and check if the expiry time is greater than current time */,
      });
      if (!userverified) {
        return res.status(400).json({
          message: " OTP EXIPIRED PLEASE REQUEST NEW OTP ",
        });
      }
      const VerifyNewOtp = await comparehashed(
        otp.toString(),
        userverified.otp,
      );
      if (!VerifyNewOtp) {
        res.status(400).json({
          message: "Invalid OTP",
        });
      }
      // creating the real user
      const user = await User.create({
        name: userverified.name,
        password: userverified.password,
        phonenumber: userverified.phonenumber,
        emailisverified: true,
        emailaddress: userverified.emailaddress,
      });
      //creating token so the user can move straight to the homepage after signup
      const payload = {
        //This are the details i am saving in my jwt payload
        name: user.name,
        emailaddress: user.emailaddress,
        id: user._id,
        phonenumber: user.phonenumber,
        Role: user.Role,
      };
      // generating the jwt token
      const token = generatetoken(payload);
      /**delete the memory stored in the TemDB database   */
      await Tempdb.deleteOne({ emailaddress: emailaddress });
      return res
        .status(201)
        .json({ message: "USER IS CREATED SUCCESSFULLY", token });
    } catch (err) {
      console.log(err);
      next(err);
    }
  }
  static async login(req, res, next) {
    const emailaddress = req.body.emailaddress;
    const password = req.body.password;
    try {
      // checking if user email is in the Databse
      const verifiedUser = await User.findOne({ emailaddress });
      if (!verifiedUser) {
        return res.status(400).json({
          message: "EMAIL DOESNT EXIST OR INCORRECT PASSWORD",
        });
      }
      // verifying the password
      const verifyPassword = await comparehashed(
        password,
        verifiedUser.password,
      );
      if (!verifyPassword) {
        return res.status(400).json({
          message: "INCORRECT PASSWORD",
        });
      }
      //GENERATING AND  sending otp for account verification
      const Otp = generateOtp();
      const OtpExpires = new Date(Date.now() + 10 * 60 * 1000);
      /**means it should expire in 10 mins from the time its generated */
      console.log(Otp); // for testing purpose not really necessary
      const loginhashedOtp = await hashing(Otp); //hashing the otp
      (await User.updateOne(
        { emailaddress }, // means find this email address of  the user
        { $set: { OtpExpires, Otp: loginhashedOtp } },
      ), // temporay set these data into the schema nd save
        await SendOtpEmail({
          Username: verifiedUser.name,
          otp: Otp,
          toEmail: emailaddress,
          type: "LoginOtp",
        }));
      return res.status(200).json({
        message: "OTP sent to the email",
      });
    } catch (errors) {
      (console.log(errors), next(errors));
    }
  }

  static async verifyLoginEmailOtp(req, res, next) {
    const otp = req.body.otp;
    const emailaddress = req.body.emailaddress;
    try {
      const userverified = await User.findOne({
        emailaddress: emailaddress, //filter
        OtpExpires: { $gt: Date.now() } /**gt means greater than
    so it means find the user and check if the expiry time is greater than current time */,
      });
      if (!userverified) {
        return res.status(400).json({
          message: " OTP EXIPIRED PLEASE REQUEST NEW OTP ",
        });
      }
      const VerifyNewOtp = await comparehashed(
        otp.toString(),
        userverified.Otp,
      );
      if (!VerifyNewOtp) {
        return res.status(400).json({
          message: "Invalid OTP",
        });
      }
      await User.updateOne(
        { _id: userverified._id }, // means find this id of  the user
        { $unset: { OtpExpires: "", Otp: "" } },
      ); //means delete the schemas holder
      const payload = {
        //This are the details i am saving in my jwt payload
        name: userverified.name,
        emailaddress: userverified.emailaddress,
        id: userverified._id,
        phonenumber: userverified.phonenumber,
        Role: userverified.Role,
      };
      // generating the jwt token
      const token = generatetoken(payload);
      return res.status(200).json({
        message: "Login successful",
        token,
      });
    } catch (err) {
      (console.log(err), next(err));
    }
  }
  static async ResendverificationCode(req, res, next) {
    const emailaddress = req.body.emailaddress;
    const type = req.body.type;
    try {
      if (!emailaddress || !type) {
        return res.status(400).json({
          message: "Emailaddress and type cant be empty",
        });
      }
      //checking in the userdb if the email is still there
      if (type === "Verification") {
        const TempUser = await Tempdb.findOne({ emailaddress });
        if (!TempUser) {
          return res.status(400).json({
            message: "User not found Sign up again",
          });
        }
        // GENERATING THE NEW OTP INCASE THE EMAIL WAS STILL FOUND
        const newOtp = generateOtp();
        const NewOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
        /**means it should expire in 10 mins from the time its generated */
        console.log(newOtp); // for testing purpose not really necessary
        // Hashing the new otp
        const New_hashedOtp = await hashing(newOtp);
        //sending the newhashedotp to the temp database and saving it
        TempUser.otp = New_hashedOtp;
        TempUser.otpExpires = NewOtpExpires;
        await TempUser.save();
        await SendOtpEmail({
          // sendingg the new email with otp alongside
          Username: TempUser.name,
          otp: newOtp,
          toEmail: TempUser.emailaddress,
          type: "Verification",
        });
        return res.status(200).json({
          message: "New OTP sent to the email",
        });
      }
      if (
        type === "LoginOtp" ||
        type === "ResetPassword" ||
        type === "UpdateEmailOtp"
      ) {
        const loggeduser = await User.findOne({ emailaddress });
        if (!loggeduser) {
          return res.status(400).json({
            message: "Check your email address or password",
          });
        }
        // GENERATING THE NEW OTP INCASE THE EMAIL WAS STILL FOUND
        const newOtp = generateOtp();
        const NewOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
        /**means it should expire in 10 mins from the time its generated */
        console.log(newOtp); // for testing purpose not really necessary
        // Hashing the new otp
        const New_hashedOtp = await hashing(newOtp);
        //sending the newhashedotp to the temp database and saving it
        loggeduser.Otp = New_hashedOtp;
        loggeduser.OtpExpires = NewOtpExpires;
        await loggeduser.save();
        await SendOtpEmail({
          // sendingg the new email with otp alongside
          Username: loggeduser.name,
          otp: newOtp,
          toEmail: loggeduser.emailaddress,
          type: "Login " || "ResetPassword",
        });

        return res.status(200).json({ message: "New OTP sent to the email" });
      }
    } catch (error) {
      console.log(error);
      next(error);
    }
  }
  static async forgotpassword(req, res, next) {
    const emailaddress = req.body.emailaddress;
    try {
      const verifiedUser = await User.findOne({
        emailaddress,
      });
      if (!verifiedUser) {
        return res.status(400).json({
          message: "User doesnt exist",
        });
      }
      const newOtp = generateOtp();
      const NewOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
      /**means it should expire in 10 mins from the time its generated */
      console.log(newOtp); // for testing purpose not really necessary
      // Hashing the new otp
      const New_hashedOtp = await hashing(newOtp);
      //sending the newhashedotp to the temp database and saving it
      await User.updateOne(
        { _id: verifiedUser._id }, // means find this id of  the user
        { $set: { OtpExpires: NewOtpExpires, Otp: New_hashedOtp } },
      );
      await SendOtpEmail({
        Username: verifiedUser.name,
        otp: newOtp,
        toEmail: verifiedUser.emailaddress,
        type: "ResetPassword",
      });
      return res.status(200).json({ message: "OTP SENT TO THE EMAIL" });
    } catch (error) {
      (console.log(error), next(error));
    }
  }
  static async Resetpassword(req, res, next) {
    const emailaddress = req.body.emailaddress;
    const otp = req.body.otp;
    const NewPassword = req.body.NewPassword;
    try {
      const verifiedUser = await User.findOne({
        emailaddress,
        OtpExpires: { $gt: Date.now() },
      });
      if (!verifiedUser) {
        return res.status(400).json({
          message: "User not found or wrong OTP",
        });
      }
      const verifyOtp = await comparehashed(otp.toString(), verifiedUser.Otp);
      if (!verifyOtp) {
        return res.status(400).json({
          message: "INVALID OTP",
        });
      }
      const hashedpassword = await hashing(NewPassword);

      await User.updateOne(
        { _id: verifiedUser._id }, // means find this id of  the user
        {
          $set: { password: hashedpassword },
          $unset: { OtpExpires: "", Otp: "" },
        },
      );
      return res
        .status(200)
        .json({ message: " PASSWORD SUCCESSFULLY CHANGED" });
    } catch (errors) {
      console.log(errors);
      next(errors);
    }
  }
}

// static is used so it can be accessed in route

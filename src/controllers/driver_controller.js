import Drivers from "../models/drivers.js";
import { SendOtpEmail } from "../utils/email";

export class DriverController {
  static async applyDriver(req, res, next) {
    const user = req.currentUser;
    const {
      PassPort,
      HomeAddress,
      City,
      DriverLicensePic,
      LicenseNumber,
      NinNumber,
      NinPic,
      VehicleModel,
      PlateNumber,
      VehicleColor,
      VehicleImage,
      EmergencyContactName,
      EmergencyContactNumber,
    } = req.body;
    try {
      if (!user) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }
      const driverStatus = await Drivers.findOne({ owner: user.id });
      // checking if the user has applied at all before if no create
      if (driverStatus) {
        if (driverStatus.Status === "Pending") {
          return res.status(400).json({
            message: `You already have a pending applicaton,
          Please wait for review before you can Re-Apply`,
          });
        }
        if (driverStatus.Status === "Approved") {
          return res.status(400).json({
            message: `${Drivers.user.name}has already been approved as a driver.
          You cant apply more than once`,
          });
        }
        await Drivers.deleteOne({ _id: driverStatus._id });
        const newDriver = await Drivers.create({
          Owner: user.id,
          PassPort: PassPort.path,
          HomeAddress: HomeAddress,
          City: City,
          DriverLicensePic: DriverLicensePic.path,
          LicenseNumber: LicenseNumber,
          NinNumber: NinNumber,
          NinPic: NinPic.path,
          VehicleModel: VehicleModel,
          PlateNumber: PlateNumber,
          VehicleColor: VehicleColor,
          VehicleImage: VehicleImage.path,
          EmergencyContactName: EmergencyContactName,
          EmergencyContactNumber: EmergencyContactNumber,
        });
        if (!newDriver) {
          return res.status(400).json({
            message: "Application Failed",
          });
        }
         await SendDriverEmail({})
      }
    } catch (error) {}
  }
}

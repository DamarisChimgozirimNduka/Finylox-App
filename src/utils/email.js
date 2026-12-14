import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const EmailTemp = {
  Verification: {
    subject: "YOUR FINLOYXX APP OTP CODE",
    getText: (Username, otp) => `HEllO ${Username},
       YOUR VERIFICATION OTP CODE IS ${otp},
       THIS CODE WILL EXPIRE IN 10 MINUTES,
       THANKS,
       FINLOYX TEAMS `,
  },
  ResetPassword: {
    subject: "RESET PASSWORD OTP CODE",
    getText: (Username, otp) => `HELLO ${Username},
       YOUR RESET PASSWORD OTP CODE IS ${otp},
       THIS CODE WILL EXPIRE IN 10 MINUTES,
       THANKS,
       FINLOYX TEAMS `,
  },
  LoginOtp: {
    subject: "YOUR FINLOYXX APP OTP CODE",
    getText: (Username, otp) => `HELLO ${Username},
       YOUR LOGIN OTP CODE IS ${otp},
       THIS CODE WILL EXPIRE IN 10 MINUTES,
       THANKS,
       FINLOYX TEAMS `,
  },
  UpdateEmailOtp: {
    subject: "YOUR FINLOYXX APP OTP CODE",
    getText: (Username, otp) => `HEllO ${Username},
       YOUR VERIFICATION OTP CODE IS ${otp},
       THIS CODE WILL EXPIRE IN 10 MINUTES,
       THANKS,
       FINLOYX TEAMS `,
  },
  pendingVendorEmail: {
    subject: "VENDOR APPLICATION RECIEVED",
    getText: (Username, Businessname) => `HEllO ${Username},
        Thank you for applying to become a vendor on Finloyxx App,

        We are pleased to confirm that we have recieved your application for your business ${Businessname},
        
        Our Team is currently reviewing your submissions. You will recieve an update on the next steps within 2-3 working days.

        No further action is required from you at this time. We kindly ask that you monitor your email for our response. Should you have any questions, please do not hesitate to reply to this email.

        Thank you for choosing to grow with Finloyxx App. We appreciate your interest and look forward to the possibility of working with you.
        Warm Regards,
       FINLOYX TEAMS `,
  },

  approvedVendorEmail: {
    subject: "CONGRATULATIONS VENDOR APPLICATION APPROVED-FINLOYXX APP",
    getText: (Username, Businessname) =>
      `HEllO ${Username},

    We are pleased to inform you that your application to become a vendor on Finyloxx App has been approved.

    Congratulations, and welcome on board!

    Your business, ${Businessname}, is now eligible to operate on the Finyloxx App platform.

    Next Steps:
    1. Log in to your vendor account {Login Link from frontend will be attached} 
    2. Complete your store profile
    3. Add your products and start selling

    Our team is available to support you as you get started. Should you require any assistance, please do not hesitate to contact us.

    We look forward to a successful partnership with you.

    Warm Regards,
    FINLOYX TEAMS`,
  },

  rejectedVendorEmail: {
    subject: "UPDATE ON YOUR VENDOR APPLICATION-FINLOYXX APP",
    getText: (Username, Businessname) =>
      `HEllO ${Username},

   Thank you for your interest in becoming a vendor on Finyloxx App and for applying with your business, ${Businessname}.

    After careful review of your application, we regret to inform you that we are unable to approve your application at this time.

    This decision may be due to incomplete information, documentation that did not meet our requirements.

    You are welcome to reapply in future once the above has been addressed. If you would like clarification on your application,
    please reply to this email and our team will be happy to assist.

    We appreciate your understanding and thank you for considering Finyloxx App.

    Warm Regards,
    FINLOYX TEAMS`,
  },

  pendingDriverEmail: {
    subject: "DRIVER APPLICATION RECIEVED",
    getText: (
      Username,
      LicenseNumber,
      VehicleModel,
      PlateNumber,
    ) => `HEllO ${Username},
        Thank you for applying to become a Driver on Finloyxx App,

        We are pleased to confirm that we have recieved your application with the following details:
        LicenseNumber: ${LicenseNumber}
        VehicleModel:${VehicleModel}
        PlateNumber:${PlateNumber}

        Our Team is currently reviewing your submissions. You will recieve an update on the next steps within 2-3 working days.

        No further action is required from you at this time. We kindly ask that you monitor your email for our response. Should you have any questions, please do not hesitate to reply to this email.

        Thank you for choosing to grow with Finloyxx App. We appreciate your interest and look forward to the possibility of working with you.

        Warm Regards,
       FINLOYX TEAMS `,
  },

  approvedDriverEmail: {
    subject: "CONGRATULATIONS DRIVER APPLICATION APPROVED-FINLOYXX APP",
    getText: (
      Username,
      LicenseNumber,
      VehicleModel,
      PlateNumber,
    ) => `HEllO ${Username},
        
      We are pleased to inform you that your application to become a Driver on Finyloxx App has been approved.

      Congratulations, and welcome on board!

      With the following details:
        LicenseNumber: ${LicenseNumber}
        VehicleModel:${VehicleModel}
     
        PlateNumber:${PlateNumber}  
        Your are now eligible to operate on the Finyloxx App platform.

    Next Steps:
    1. Log in to your Driver Account {Login page Link from frontend will be attached} 
    2. Turn your Status to Online to recieve Orders.

    Our team is available to support you as you get started. Should you require any assistance, please do not hesitate to contact us.
        
      Warm Regards,
      FINLOYX TEAMS `,
  },
  rejectedDriverEmail: {
    subject: "UPDATE ON YOUR DRIVER APPLICATION-FINLOYXX APP",
    getText: (Username, LicenseNumber, VehicleModel, PlateNumber) =>
      `HEllO ${Username},

    Thank you for your interest in becoming a Driver on Finyloxx App,

    After careful review of your application, we regret to inform you that we are unable to approve your application at this time.
     With the following details:
        LicenseNumber: ${LicenseNumber}
        VehicleModel:${VehicleModel}
        PlateNumber:${PlateNumber}  

    This decision may be due to incomplete information, documentation that did not meet our requirements.

    You are welcome to re-apply in future once the above has been addressed. If you would like clarification on your application,
    please reply to this email and our team will be happy to assist.
    {the link to reapply page from frontend will be attached here }

    We appreciate your understanding and thank you for considering Finyloxx App. 

    Warm Regards,
    FINLOYX TEAMS`,
  },
};

export const SendOtpEmail = async ({ Username, otp, toEmail, type }) => {
  try {
    const template = EmailTemp[type];
    if (!template) {
      throw new Error(`UNKNOWN EMAIL TYPE ${type}`);
    }
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: [toEmail],
      subject: template.subject,
      text: template.getText(Username, otp),
    });
    console.log(`Email Sent to the user ${type}`);
  } catch (error) {
    console.log(error);
    throw new Error("Email not sent ");
  }
};

export const SendVendorEmail = async ({
  Username,
  Businessname,
  toEmail,
  type,
}) => {
  try {
    const template = EmailTemp[type];
    if (!template) {
      throw new Error(`UNKNOWN EMAIL TYPE ${type}`);
    }
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: [toEmail],
      subject: template.subject,
      text: template.getText(Username, Businessname),
    });
    console.log(`Email Sent to the user ${type}`);
  } catch (error) {
    console.log(error);
    throw new Error("Email not sent ");
  }
};

export const SendDriverEmail = async ({
  Username,
  LicenseNumber,
  VehicleModel,
  PlateNumber,
  toEmail,
  type,
}) => {
  try {
    const template = EmailTemp[type];
    if (!template) {
      throw new Error(`UNKNOWN EMAIL TYPE ${type}`);
    }
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: [toEmail],
      subject: template.subject,
      text: template.getText(
        Username,
        LicenseNumber,
        VehicleModel,
        PlateNumber,
      ),
    });
    console.log(`Email Sent to the user ${type}`);
  } catch (error) {
    console.log(error);
    throw new Error("Email not sent ");
  }
};

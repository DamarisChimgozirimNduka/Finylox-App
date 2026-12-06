import User from "../models/user.js";
import { comparehashed, hashing } from "../utils/bcryhash.js";
import { SendOtpEmail } from "../utils/email.js";
import { generateOtp } from "../utils/otpgen.js";

export class UserController{
    static async Profile(req, res, next){ // this is READ IN THE CRUD 
        try{ 
            console.log(req.currentUser)
            const getProfile = req.currentUser
        res.status(201).json({
            message: "profile of user successfully downloaded",
            getProfile:getProfile
        })
        }catch(err){
            next(err)
        }
    }/**This profile is what helps me send to the frontend what to display when the user clicks on the profile icon
    Remember the only thing you can change are things attached to the payload */


    // creating functions that enables the user be able to change&&update  their profile details
    static async UpdateUserProfile(req,res,next){// this is UPDATE IN THE CRUD 
        const user= req.currentUser;
        const{ Newname, Newphonenumber} = req.body

        try {
            const getData={} // this is to hold all users input so i can update all at one


            if (Newname){
                getData.name = Newname;
            }; 

            if (Newphonenumber){
                getData.phonenumber = Newphonenumber;
            };
            
            const profile =   await User.findByIdAndUpdate(user.id,
            {$set: getData}, // means update in the database the data stored in the variable getData
            {returnDocument:"after"}// means that it should set the name in req.currentuser also to the new name and not just in the backend 
        )
         if(profile){
           return res.status(200).json({
                message: "Profile Updated",
                profile:profile // helps the frontend to update the screen with the new details immediately without the user  having to refresh or login 
            })
         }
            
        } catch (error) {
           next(error) 
        }
}
    


    static async UpdateEmail(req,res, next){
        const Newemailaddress = req.body.Newemailaddress
       const  user= req.currentUser
         try{
        const otp = generateOtp();
        const OtpExpires = new Date(Date.now()+ 10*60*1000);
        console.log(otp);
        const hashingOtp = await hashing(otp);
        await User.updateOne(
        { _id: user.id },
        { $set: { OtpExpires: OtpExpires, Otp: hashingOtp } })
        await SendOtpEmail({
             Username:user.name,
             otp: otp,
             toEmail:Newemailaddress,
              type: "UpdateEmailOtp"
           });
           return res.status(200).json({message: "OTP SENT TO THE EMAIL"});
    }catch(err){
        next(err)
    }    
    }




    static async VerifyEmailUpdate(req,res,next){
        const user = req.currentUser;
        const otp = req.body.otp;
        const Newemailaddress= req.body.Newemailaddress
        try{
            const verifiedUser = await User.findOne({
         _id:user.id,
        OtpExpires:{$gt:Date.now()}
      });  
      if(!verifiedUser){
        return res.status(400).json({
            message:"OTP EXPIRED REQUSET NEW ONE"
        })
      } 
         //confirm otp next
            const verifyOtp = await comparehashed(otp.toString(), verifiedUser.Otp)
            if(!verifyOtp){
             return res.status(400).json({
                    message:"INVALID OTP"
                })
            }
            //update the email
        const profile = await User.findByIdAndUpdate(
        user.id, // means find this id of  the user 
      { 
        $unset:{OtpExpires:"",Otp:""}, //remove from the database
        $set:{emailaddress: Newemailaddress,} //put in the database
    },
    {returnDocument:"after"}// means that it should set the phonenumber in req.currentuser also to the new number and not just in the backend 
);
  return res.status(200).json({
    message:"Email Address updated",
    profile:profile // helps the frontend to update the screen with the new details immediately without the user  having to refresh or login 
 })
 }catch(err){
            next(err)
        }
    
    }  
    static async UpdateUserPassword(req,res,next){
        const user =req.currentUser;
        const {CurrentPassword, NewPassword }= req.body;
        try {
          const  verifiedUser = await User.findOne(
            {_id:user.id}
          )
          if(!verifiedUser){
            return res.status(400).json({
                message:"USER NOT FOUND"
            })
          }
          const verifiedPassword = await comparehashed(verifiedUser.password.toString(), CurrentPassword)
          if(!verifiedPassword){
            return res.status(400).json({
                message:"Incorrect password check the password"
            })
          }
          const hashPassword = await hashing(NewPassword)
         const profile = await User.updateOne(
            {_id:user.id},
                {$set:{Password:hashPassword}},
          )
          if(profile){
            return res.status(200).json({
                message:"Password Updated"
            })
          }
        } catch (error) {
            next(error)
        }
    }
    static async UploadProfilePic (req,res,next){
        const ProfilePic = req.file;
        const user = req.currentUser;
        try {
            const  verifiedUser = await User.findOne(
            {_id:user.id}
          )
          if(!verifiedUser){
            return res.status(400).json({
                message:"USER NOT FOUND"
            })
          };
            if(!ProfilePic){
             return res.status(400).json({
                    message:"No file Upload"
                })
            };
            const profile = await User.updateOne(
                {_id:user.id},//answers the question whose detail are we updating
                {$set:{ProfilePic:ProfilePic.path}} //answers the question what are we updating and we are trying to save the image path
            );
            if(profile){
              return res.status(200).json({
                    message:"Profile Picture Uploaded"
                })
            } 
        } catch (error) {
            next(error)
        }

    }
    //Delete account
    static async deleteAccount(req,res,next){// this is the D in CRUD 
        const user = req.currentUser;
        try {
            await User.findByIdAndDelete(user.id) 
          return res.status(200).json({
            message: "Account Deleted"
          })    
        } catch (error) {
            next(error)
        }
    }
}








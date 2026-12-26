import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary-v2";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  secure: true, // to ensure the url generated has https
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

//where to save the images/ VIDEOS/ AUDIOS collected
const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file, cb) => {
    // destination is stating where you want the images to be saved whereby directing it to the upload folder created earlier
    let folder = "finylox/images";
    // meaning if the documents coming starts with image it should be saved in images folder that is inside upload folder
    if (file.mimetype.startsWith("audio")) folder = "finylox/audio";
    if (file.mimetype.startsWith("video")) folder = "finylox/video";
    /*cb means call back and is generated inside multer so dont too worry about it. The null is for the checking errors**/
    const user = req.currentUser;
    // How we want the filename to be stored
    return {
      folder,
      resource_type: "auto",
      public_id: ` ${user.name}-${Date.now()}-${file.originalname}`,
      transformation: file.mimetype.startsWith("image/")
        ? [
            { width: 1200, crop: "limit" },
            { quality: "auto", fetch_format: "auto" },
          ]
        : [],
    };
  },
});
// what type of docs will be allowed this is like the middleware or gate pass that determines what and what is allowed through the multer
const ImageFilter = (req, file, cb) => {
  //gateway for the image
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("only image allowed"), false);
  }
};
const AudioFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("audio/")) {
    cb(null, true);
  } else {
    cb(new Error("only audio allowed"), false);
  }
};
const VideoFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb(new Error("only video allowed"), false);
  }
};
export const UploadPic = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: ImageFilter,
}); //filesize 5mb max
export const UploadAudio = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: AudioFilter,
}); //filesize 10mb max
export const UploadVideo = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: VideoFilter,
}); //filesize 50mb max

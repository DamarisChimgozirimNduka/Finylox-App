import multer from "multer";

//where to save the images/ VIDEOS/ AUDIOS collected
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // destination is stating where you want the images to be saved whereby directing it to the upload folder created earlier
    if (file.mimetype.startsWith("image")) {
      // same applies for videos or pdf or voice note i shold create the folders inside the upload folders
      cb(null, "uploads/images"); // meaning if the documents coming starts with image it should be saved in images folder that is inside upload folder
    } else if (file.mimetype.startsWith("audio")) {
      cb(null, "uploads/voice");
    } else if (file.mimetype.startsWith("video")) {
      cb(null, "uploads/video");
    } else {
      cb(new Error("Unknown File Format"), false);
    } /*cb means call back and is generated inside multer so dont too worry about it. The null is for the checking errors**/
  },
  // How we want the filename to be stored
  filename: (req, file, cb) => {
    const user = req.currentUser;
    cb(null, `${user.name}-${Date.now()}-${file.originalname}`); // giving the docs saved a name so the doc will bear the usersname the time created and the original file name
  },
});
// what type of docs will be allowed this is like the middleware or gate pass that determines what and what is allowed through the multer
const ImageFilter = (req, file, cb) => {
  //gateway for the image
  if (file.mimetype === "image/jpg" || "image/png") {
    cb(null, true);
  } else {
    cb(new Error("only image allowed"), false);
  }
};
const AudioFilter = (req, file, cb) => {
  if (file.mimetype === "audio/") {
    cb(null, true);
  } else {
    cb(new Error("only audio allowed"), false);
  }
};
const VideoFilter = (req, file, cb) => {
  if (file.mimetype === "video/") {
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

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary =require ("../config/cloudinary");

const storage = new CloudinaryStorage({
    cloudinary,
    params:{
        folder: "careerpilot-resumes",
        resource_type:"raw",
        allowed_formats:["pdf"],
    },
});

const upload = multer({
    storage,
    limits:{
        fileSize:50*1024*1024,
    },
});

module.exports=upload;
const express=require("express");
const router =express.Router();

const upload =require("../middleware/upload");
const authMiddleware =require("../middleware/auth.middleware");
const{ uploadResume } = require("../controllers/resume.controller");

ReadableStreamDefaultReader.post(
    "/upload",
    authMiddleware,
    upload.single("resume"),
    uploadResume
);

module.exports=router;
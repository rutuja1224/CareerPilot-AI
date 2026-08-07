const Resume =require("../models/Resume");

const uploadResume =async(req,res)=>{
    try{
        if(!req.file){
            return res,status(400).json({
                success:false,
                message:"Please upload a resume",
            })
        }
    

        const resume = await Resume.create({
            user: req.user.id,
            resumeUrl: req.file.path,
            originalName: req.file.originalname,
            publicId: req.file.filename,
        });

        res.status(201).json({
            success: true,
            message: "Resume uploaded successfully",
            data: resume,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};
module.exports = {
    uploadResume,
};
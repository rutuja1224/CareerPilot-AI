const Resume = require("../models/Resume");
const { PDFParse } = require("pdf-parse");
const axios = require("axios");
const gemini = require("../config/gemini");

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a resume",
            });
        }

        const pdfResponse = await axios.get(req.file.path, {
            responseType: "arraybuffer",
        });

        const parser = new PDFParse({
            data: pdfResponse.data,
        });

        const result = await parser.getText();

        const extractedText = result.text;

        await parser.destroy();

        console.log("Resume text extracted successfully");
        console.log(extractedText.substring(0, 500));

        const resume = await Resume.create({
            user: req.user.id,
            resumeUrl: req.file.path,
            originalName: req.file.originalname,
            publicId: req.file.filename,
            extractedText: extractedText,
        });
        console.log("NEW RESUME SAVED:", resume._id);

        res.status(201).json({
            success: true,
            message: "Resume uploaded successfully",
            data: resume,
        });

    } catch (error) {
        console.error("Resume Upload Error:", error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const analyzeResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found",
            });
        }

        if (!resume.extractedText) {
            return res.status(400).json({
                success: false,
                message: "Resume text is not available",
            });
        }


        const prompt = `
You are an expert ATS resume analyzer.

Analyze the following resume and return ONLY valid JSON.

Return this exact structure:

{
  "atsScore": number,
  "skills": [],
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "suggestions": []
}

Resume:
${resume.extractedText}
`;
        const interaction = await gemini.interactions.create({
            model: "gemini-3.5-flash-lite",
            input: prompt,
            store: false,
        });
        const analysisText = interaction.output_text;

        console.log("AI Analysis:");
console.log(analysisText);

let analysisData;

try {
    const cleanedText = analysisText
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    analysisData = JSON.parse(cleanedText);
} catch (error) {
    console.error("JSON Parse Error:", error);

    return res.status(500).json({
        success: false,
        message: "AI returned invalid JSON",
    });
}

        res.status(200).json({
            success: true,
            message: "Resume analyzed successfully",
            data: analysisText,
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error);

        res.status(500).json({
            success: false,
            message: "Resume analysis failed",
        });
    }
};


module.exports = {
    uploadResume,
    analyzeResume,
};
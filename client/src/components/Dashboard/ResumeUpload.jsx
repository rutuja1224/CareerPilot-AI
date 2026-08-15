import {useState} from "react";
import {toast } from "react-toastify";
import api from "../../services/api";


function ResumeUpload(){

    const [file ,setFile] =useState(null);
    const [loading ,setLoading] =useState(false);
    const [analyzing ,setAnalyzing]= useState(false);
    const [analysis ,setAnalysis]= useState(null);

    function handleFileChange(e){
        const selectedFile=e.target.files[0];

        if(!selectedFile) return;

        if(selectedFile.type !=="application/pdf"){
            toast.error("Only PDF files are allowed");
            return;
        }
            if(selectedFile.size> 50*1024*1024){
                toast.error("File size must be less than 50 MB");
                return;
            }

            setFile(selectedFile);
            setAnalysis(null);
        }

        async function handleUpload(){
            if(!file){
                toast.error("Please select a resume first");
                return;
            }

            const formData = new FormData();
            formData.append("resume",file);

            try{
                setLoading(true);

                const response=await api.post(
                    "/resume/upload",
                    formData
                );

                toast.success("Resume Uploaded successfully");
                const resumeId =response.data.data._id;
                console.log("NEW RESUME ID: ",resumeId);
                await handleAnalyze(resumeId);
                setFile(null);
            }

            catch(error){
                console.error("Resume Upload Error: ",error);

                toast.error(
                    error.response?.data?.message ||
                    "Resume upload failed"
                );
            }
            finally{
                setLoading(false);
            }
        }
    
async function handleAnalyze(resumeId){

    try{
        setAnalyzing(true);
        const response =await api.post(
            `/resume/analyze/${resumeId}`
        );

        console.log("AI ANALYSIS: ",response.data);
        console.log("AI DATA:",response.data.data);

        let analysisData=response.data.data;

        if(typeof analysisData ==="string"){
            analysisData= analysisData
            .replace(/```json/g,"")
            .replace(/```/g,"")
                .trim();

                analysisData=JSON.parse(analysisData);
        }
        console.log("AI ANALYSIS PARSED:",analysisData);
        setAnalysis(analysisData);
        toast.success("Resume analyzed successfully");
    }
    catch(error){
        console.error("Resume Analysis Error:",error);
        toast.error(
            error.response?.data?.message||
            "Resume analysis failed"
        );
    }
    finally{
        setAnalyzing(false);
    }
}
    return (
         <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">

            <div className="mb-6">
             

                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">
AI Carrer Tool
              </p>
                   <h2 className="text-2xl font-bold text-white">
                    Resume Analyzer
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                    Upload your resume and get an AI-powered ATS analysis.
                </p>
            </div>

           <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/70 p-10 transition-all duration-300 hover:border-cyan-400 hover:bg-slate-950">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-4xl transition group-hover:scale-110">
                    📄
                </div>

                 <p className="mt-5 text-sm font-semibold text-slate-200">
                    {file
                        ? file.name
                        : "Click to select your resume"}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                    PDF only • Maximum 50MB
                </p>

                <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                />
            </label>

            {/* Upload Button */}
            {file && (
                <button
                    type="button"
                    onClick={handleUpload}
                    disabled={loading || analyzing}
                    className="mt-5 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Uploading Resume..."
                        : analyzing
                        ? "AI is Analyzing..."
                        : "Upload & Analyze Resume"}
                </button>
            )}

            {/* Loading */}
            {analyzing && (
                <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-center">
                    <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

                    <p className="text-sm font-medium text-white">
                        AI is analyzing your resume...
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        This may take a few seconds.
                    </p>
                </div>
            )}

            {analysis && (
                <div className="mt-8 space-y-5">

              
                    <div className="rounded-2xl bg-slate-950 p-6 text-center">
                        <p className="text-sm font-medium text-slate-400">
                            ATS SCORE
                        </p>

                        <p className="mt-2 text-5xl font-bold text-cyan-400">
                            {analysis.atsScore}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            out of 100
                        </p>
                    </div>

                   
                    <div className="rounded-2xl bg-slate-950 p-5">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Skills
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {analysis.skills?.map((skill, index) => (
                                <span
                                    key={index}
                                    className="rounded-full bg-cyan-500/10 px-3 py-1.5 text-sm text-cyan-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    
                    <div className="rounded-2xl bg-slate-950 p-5">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Strengths
                        </h3>

                        <div className="space-y-2">
                            {analysis.strengths?.map((item, index) => (
                                <p
                                    key={index}
                                    className="text-sm leading-6 text-slate-300"
                                >
                                    ✓ {item}
                                </p>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-slate-950 p-5">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Weaknesses
                        </h3>

                        <div className="space-y-2">
                            {analysis.weaknesses?.map((item, index) => (
                                <p
                                    key={index}
                                    className="text-sm leading-6 text-slate-300"
                                >
                                    ⚠ {item}
                                </p>
                            ))}
                        </div>
                    </div>

                   
                    <div className="rounded-2xl bg-slate-950 p-5">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Missing Skills
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {analysis.missingSkills?.map((skill, index) => (
                                <span
                                    key={index}
                                    className="rounded-full bg-red-500/10 px-3 py-1.5 text-sm text-red-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-slate-950 p-5">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            AI Suggestions
                        </h3>

                        <div className="space-y-3">
                            {analysis.suggestions?.map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-xl bg-slate-900 p-3 text-sm leading-6 text-slate-300"
                                >
                                    {index + 1}. {item}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            )}

        </div>
    );
}

export default ResumeUpload;
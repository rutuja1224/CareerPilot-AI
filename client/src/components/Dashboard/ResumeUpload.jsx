import {useState} from "react";
import {toast } from "react-toastify";
import api from "../../services/api";


function ResumeUpload(){
    const [file ,setFile] =useState(null);
    const [loading ,setLoading] =useState(false);

    function handleFileChange(e){
        const selectedFile=e.target.files[0];

        if(!selectedFile) return;

        if(selectedFile.type !=="application/pdf"){
            toast.error("Only PDF files are allowed");
            return;
        }
            if(selectedFile.size> 50*1024*1024){
                toast.error("File size must be less than 5 MB");
                return;
            }

            setFile(selectedFile);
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

                toast.success(response.data.message);

                setFile(null);
            }
            catch(error){
                toast.error(
                    error.response?.data?.message ||
                    "Resume upload failed"
                );
            }
            finally{
                setLoading(false);
            }
        }
    

    return (
         <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">

            <div className="mb-5">
                <h2 className="text-xl font-bold text-white">
                    Resume Analyzer
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                    Upload your resume to start your AI-powered analysis.
                </p>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 p-8 transition hover:border-cyan-500">

                <span className="text-4xl">
                    📄
                </span>

                <span className="mt-3 text-sm font-medium text-slate-300">
                    {file
                        ? file.name
                        : "Click to select your resume"}
                </span>

                <span className="mt-1 text-xs text-slate-500">
                    PDF only • Maximum 5MB
                </span>

                <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                />
            </label>

            {file && (
                <button
                    type="button"
                    onClick={handleUpload}
                    disabled={loading}
                    className="mt-5 w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Uploading Resume..."
                        : "Upload Resume"}
                </button>
            )}

        </div>
    
    );
}

export default ResumeUpload;
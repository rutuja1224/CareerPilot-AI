import ResumeUpload from "../components/dashboard/ResumeUpload";

function Resume() {
    return (
        <div className="min-h-screen bg-slate-950 px-6 py-28">
            <div className="mx-auto max-w-4xl">

                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold text-cyan-400">
                        AI POWERED
                    </p>

                    <h1 className="text-4xl font-bold text-white">
                        Resume Analyzer
                    </h1>

                    <p className="mt-3 max-w-2xl text-slate-400">
                        Upload your resume and get AI-powered insights,
                        ATS analysis and professional improvement suggestions.
                    </p>
                </div>

                <ResumeUpload />

            </div>
        </div>
    );
}

export default Resume;
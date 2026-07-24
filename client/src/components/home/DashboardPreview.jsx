import {
    CheckCircle2,
    Briefcase,
    FileText,
    Sparkles,
} from "lucide-react";

function DashboardPreview() {
    return (
        <div className="relative w-full max-w-md">
            <div className=" -top-5 -right-90 h-10 w-40 rounded-full bg-cyan-500/20 blur-3xl"></div>
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 px-10 py-5">
                <div className="flex items-center justify-between border-b border-slate-800 px-2 py-1">
                   
                    
                </div>
                <div className="border-b border-slate-800 px-6 py-5">
                    <h3 className="text-xl font-semibold text-white">
                        Welcome Back 👋
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        Your AI Career Mentor is ready to guide you.
                    </p>
                </div>

                <div className="border-b border-slate-800 px-6 py-5">
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-slate-300">ATS Score</span>

                        <span className="font-bold text-cyan-400">
                            92 / 100
                        </span>
                    </div>

                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-slate-300">
                            Resume Status
                        </span>

                        <div className="flex items-center gap-2 text-emerald-400">
                            <CheckCircle2 size={18} />
                            <span>Passed</span>
                        </div>
                    </div>
                </div>


                <div className="border-b border-slate-800 px-6 py-5">
                    <h3 className="mb-4 font-semibold text-white">
                        Skills Progress
                    </h3>

                    {[
                        ["React", "90%"],
                        ["Node.js", "75%"],
                        ["MongoDB", "68%"],
                        ["Express", "80%"],
                    ].map(([skill, value]) => (
                        <div key={skill} className="mb-4">
                            <div className="mb-2 flex justify-between text-sm">
                                <span className="text-slate-300">{skill}</span>
                                <span className="text-cyan-400">{value}</span>
                            </div>

                            <div className="h-2 rounded-full bg-slate-800">
                                <div
                                    className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                                    style={{ width: value }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="border-b border-slate-800 px-6 py-5">
                    <div className="mb-3 flex items-center gap-2">
                        <Briefcase className="text-cyan-400" size={20} />

                        <h3 className="font-semibold text-white">
                            Upcoming Interview
                        </h3>
                    </div>

                    <p className="text-white">
                        Google Internship
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                        Tomorrow • 10:00 AM
                    </p>
                </div>


                <div className="border-b border-slate-800 px-6 py-5">
                    <div className="mb-3 flex items-center gap-2">
                        <Sparkles className="text-cyan-400" size={20} />

                        <h3 className="font-semibold text-white">
                            AI Suggestion
                        </h3>
                    </div>

                    <p className="text-sm leading-7 text-slate-300">
                        Complete JWT Authentication before starting
                        Role Based Access Control.
                    </p>
                </div>


                <div className="px-6 py-5">
                    <div className="mb-3 flex items-center gap-2">
                        <FileText className="text-cyan-400" size={20} />

                        <h3 className="font-semibold text-white">
                            Recent Activity
                        </h3>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-300">
                        <li>✔ Resume Uploaded</li>
                        <li>✔ ATS Analysis Completed</li>
                        <li>✔ AI Roadmap Generated</li>
                    </ul>
                </div>

            </div>
        </div>

    )
}


export default DashboardPreview;
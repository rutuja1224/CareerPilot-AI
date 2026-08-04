import { useAuth } from "../../context/AuthContext";

function WelcomeCard() {
    const { user } = useAuth();

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-lg">
            <h1 className="text-3xl font-bold text-white">
                Welcome back, {user?.fullName || "Student"} 👋
            </h1>

            <p className="mt-3 text-slate-400">
                Continue your AI-powered placement journey. Upload your resume,
                analyze your skills, and discover personalized job opportunities.
            </p>

            <button className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-600">
                upload Resume
            </button>

        </div>
    )
}
export default WelcomeCard;
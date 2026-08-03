import Navbar from "../components/layout/Navbar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold">
                        Welcome to CareerPilot AI 🚀
                    </h1>

                    <p className="mt-4 text-slate-400">
                        Login Successful
                    </p>
                </div>
            </div>
        </>
    );
}

export default Dashboard;
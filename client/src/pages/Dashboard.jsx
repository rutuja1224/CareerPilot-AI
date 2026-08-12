console.log("NEW DASHBOARD LOADED");
import Navbar from "../components/layout/Navbar";

import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCards from "../components/dashboard/StatsCards";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";
import ResumeUpload from "../components/dashboard/ResumeUpload";

function Dashboard() {
    
    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 pt-28 pb-10">
                <div className="max-w-7xl mx-auto px-6 space-y-8">

                    <WelcomeCard />

        <ResumeUpload />
                    <StatsCards />

                    <QuickActions />

                    <RecentActivity />

                </div>
            </div>
        </>
    );
}

export default Dashboard;
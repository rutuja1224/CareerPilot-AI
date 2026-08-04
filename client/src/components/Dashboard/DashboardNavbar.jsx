import { useAuth } from "../../context/AuthContext";

function DashboardNavbar() {
    const { user } = useAuth();

    return (
        <header className="boarder-b border-slate-800 bg-slate-900/80 beckdrop-blur">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <h1 className="text-2xl font-bold">
                    <span className="text-white">Career</span>
                    <span className="text-cyan-400">Pilot</span>
                    <span className="text-blue-500">AI</span>
                </h1>

                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
                        {user?.fullName?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div>
                        <p className="text-sm font-semibold">
                            {user?.fullName}
                        </p>
                        <p className="text-xs text-slate-400">
                            Student
                        </p>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default DashboardNavbar;
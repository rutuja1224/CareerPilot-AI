function QuickActions() {
    const actions = [
        {
            title: "Upload Resume",
            icon: "🧾"
        },
        {
            title: "Analayze Resume",
            icon: "🤖",
        },
        {
            title: "Learning Roadmap",
            icon: "🛣️"
        },
        {
            title: "Recommended Jobs",
            icon: "💼",
        },
    ];

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">

            <h2 className="mb-6 text-2xl font-bold">
                Quick Actions
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {actions.map((action, index) => (

                    <button
                        key={index}
                        className="rounded-xl border border-slate-700 bg-slate-950 p-6 transition-all duration-300 hover:border-cyan-500 hover:bg-slate-800"
                    >
                        <div className="text-4xl">
                            {action.icon}
                        </div>
                        <p className="mr-3 font-medium">
                            {action.titl}
                        </p>
                    </button>
                ))}
            </div>
        </div>
    );
}


export default QuickActions;
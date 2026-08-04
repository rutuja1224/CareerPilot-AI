function StatsCards() {
    const stats = [
        {
            title: "Resume Status",
            value: "Not Uploaded",
            color: "text-yellow-400",
        },
        {
            title: "AI Score",
            value: "--",
            color: "text-cyan-400",
        },
        {
            title: "Job Matches",
            value: "0",
            color: "text-green-400",
        },
    ];

    return (
        <div className="grid gap-6 md:grid-cols-3">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
                >
                    <h3 className="text-slate-400">{stat.title}</h3>

                    <p className={`mt-4 text-2xl font-bold ${stat.color}`}>
                        {stat.value}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default StatsCards;
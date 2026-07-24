import {
  Users,
  Building2,
  BadgeCheck,
  Briefcase,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50K+",
    label: "Active Students",
  },
  {
    icon: BadgeCheck,
    value: "95%",
    label: "ATS Accuracy",
  },
  {
    icon: Building2,
    value: "100+",
    label: "Partner Companies",
  },
  {
    icon: Briefcase,
    value: "1M+",
    label: "Interview Questions",
  },
];

function Statistics() {
  return (
    <section className="bg-[#020617] py-28">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm">
            Statistics
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Trusted By
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Thousands Of Students
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            CareerPilot AI helps students improve placement readiness
            through AI-powered guidance and analytics.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {item.value}
                </h3>

                <p className="mt-3 text-slate-400 text-lg">
                  {item.label}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Statistics;
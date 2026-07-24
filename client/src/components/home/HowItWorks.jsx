import { Upload, BrainCircuit, Laptop2, Trophy } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Resume",
    description:
      "Upload your resume and let our AI analyze your profile instantly.",
  },
  {
    icon: BrainCircuit,
    title: "AI Analysis",
    description:
      "Get ATS score, skill gap analysis and personalized recommendations.",
  },
  {
    icon: Laptop2,
    title: "Practice & Learn",
    description:
      "Attend AI mock interviews, solve coding challenges and follow your roadmap.",
  },
  {
    icon: Trophy,
    title: "Crack Placement",
    description:
      "Track your progress and confidently crack your dream company interview.",
  },
];

function HowItWorks() {
  return (
    <section className="bg-[#020617] py-28">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Get Started In
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Just 4 Simple Steps
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Our AI guides you from resume building to placement preparation with
            a structured and personalized learning experience.
          </p>

        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-cyan-500 text-white font-bold flex items-center justify-center shadow-lg">
                  {index + 1}
                </div>

                <div className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Icon size={32} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
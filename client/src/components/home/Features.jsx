import {
  FileText,
  BrainCircuit,
  Code2,
  Route,
  Bot,
  BarChart3,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: FileText,
    title: "AI Resume Analyzer",
    description:
      "Analyze your resume with AI, improve ATS score and get professional suggestions.",
  },
  {
    icon: BrainCircuit,
    title: "AI Mock Interview",
    description:
      "Practice technical and HR interviews with real-time AI feedback and scoring.",
  },
  {
    icon: Code2,
    title: "Coding Tracker",
    description:
      "Track DSA progress, coding streaks and prepare for technical interviews.",
  },
  {
    icon: Route,
    title: "Learning Roadmap",
    description:
      "Receive a personalized roadmap based on your skills and career goals.",
  },
  {
    icon: Bot,
    title: "AI Career Mentor",
    description:
      "Ask career questions anytime and get AI-powered guidance for placements.",
  },
  {
    icon: BarChart3,
    title: "Placement Analytics",
    description:
      "Monitor ATS score, interview performance and overall placement readiness.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="bg-[#020617] py-28"
    >
      <div className="mx-auto max-w-7xl px-8">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-lg text-cyan-400">
            Features
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Everything You Need To
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Crack Your Dream Placement
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            CareerPilot AI provides all the essential tools required
            to prepare, practice and succeed in placement interviews.
          </p>

        </div>


        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;
import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="bg-[#020617] py-28">
      <div className="max-w-7xl mx-auto px-8">

        <div className="relative overflow-hidden rounded-[32px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 px-10 py-20 text-center">

          {/* Background Glow */}
          <div className="absolute -top-20 left-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute -bottom-20 right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[120px]" />

          <div className="relative z-10">

            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-400">
              Start Your Journey
            </span>

            <h2 className="mt-8 text-5xl font-bold text-white md:text-6xl">
              Ready To Crack
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Your Dream Placement?
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400">
              Join thousands of students using CareerPilot AI to improve
              resumes, practice interviews, track coding progress and land
              their dream job.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

              <button className="flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-600">
                Get Started Free
                <ArrowRight size={20} />
              </button>

              <button className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-400">
                Book Demo
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;
import Button from "../common/Button";
import DashboardPreview from "./DashboardPreview";

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#020617] text-white overflow-hidden pt-32">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[150px]"></div>


      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">


        {/* LEFT CONTENT */}

        <div>

          <div className="inline-flex px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-sm">
            🚀 AI Powered Placement Platform
          </div>


          <h1 className="text-7xl font-black leading-tight text-white">

            Crack Your

            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Dream Placement
            </span>

          <span className="bolck">With AI</span>
            

          </h1>


          <p className="mt-8 text-lg text-slate-400 leading-8 max-w-xl">

            CareerPilot AI helps students prepare for placements
            with AI resume analysis, mock interviews,
            coding practice and personalized learning roadmaps.

          </p>


          <div className="flex gap-5 mt-10">

            <Button size="lg">
              Get Started
            </Button>


            <Button 
              variant="outline"
              size="lg"
            >
              Watch Demo
            </Button>

          </div>
        </div>


        <div className="flex justify-center">

          <DashboardPreview />

        </div>

      </div>

    </section>
  );
}


export default Hero;
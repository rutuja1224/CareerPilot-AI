function AuthLayout({title,subtitle,children}){
    return(
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-6 py-16">
            <div className="absolute left-20 top-20 h-80  w-80 rounded-full bg-cyan-500/10 blur-[140px]"/>

                <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[160px]" />
                  <div className="relative z-10 grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
                            <div className="hidden lg:block">

            
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
            🚀 AI Powered Placement Platform
          </span>

          <h1 className="mt-8 text-6xl font-extrabold leading-tight text-white">
            Crack Your
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Dream Placement
            </span>
            With AI
          </h1>

        
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            CareerPilot AI helps students prepare for placements through
            AI-powered resume analysis, mock interviews, coding practice,
            personalized learning roadmaps and career insights.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">50K+</h3>
              <p className="mt-2 text-slate-400">Students</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">100+</h3>
              <p className="mt-2 text-slate-400">Companies</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">95%</h3>
              <p className="mt-2 text-slate-400">ATS Accuracy</p>
            </div>

          </div>

        </div>

        <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">

          <h2 className="text-3xl font-bold text-white text-center">
            {title}
          </h2>

          <p className="mt-2 text-slate-400 text-center">
            {subtitle}
          </p>

          <div className="mt-8">
            {children}
          </div>

        </div>

      </div>

    </section>
  );
}

export default AuthLayout;
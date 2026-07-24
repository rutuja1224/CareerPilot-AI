function TrustedCompanies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "TCS",
    "Infosys",
    "Accenture",
  ];

  return (
    <section className="bg-[#020617] py-20">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            Trusted By Students Preparing For
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            Top Tech Companies
          </h2>

        </div>

        {/* Companies */}

        <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">

          {companies.map((company) => (
            <div
              key={company}
              className="group rounded-2xl border border-slate-800 bg-slate-900/60 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
            >
              <h3 className="text-lg font-semibold text-slate-300 transition-colors duration-300 group-hover:text-white">
                {company}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default TrustedCompanies;
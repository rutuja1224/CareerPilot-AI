

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#020617]">

      <div className="mx-auto grid max-w-7xl gap-12 px-8 py-20 md:grid-cols-4">

        {/* Brand */}

        <div>
          <h2 className="text-3xl font-bold text-white">
            Career<span className="text-cyan-400">Pilot AI</span>
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            AI-powered placement platform helping students prepare smarter,
            practice better and achieve career success.
          </p>
        </div>

        {/* Platform */}

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Platform</h3>

          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-cyan-400 cursor-pointer">Features</li>
            <li className="hover:text-cyan-400 cursor-pointer">Roadmap</li>
            <li className="hover:text-cyan-400 cursor-pointer">Pricing</li>
            <li className="hover:text-cyan-400 cursor-pointer">Dashboard</li>
          </ul>
        </div>

        {/* Company */}

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Company</h3>

          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-cyan-400 cursor-pointer">About</li>
            <li className="hover:text-cyan-400 cursor-pointer">Careers</li>
            <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
            <li className="hover:text-cyan-400 cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* Social */}

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Follow Us</h3>

          <div className="flex gap-4">
            <a
              href="#"
              className="rounded-xl border border-slate-700 px-4 py-2 hover:border-cyan-500 hover:text-cyan-400"
            >
              GitHub
            </a>

            <a
              href="#"
              className="rounded-xl border border-slate-700 px-4 py-2 hover:border-cyan-500 hover:text-cyan-400"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="rounded-xl border border-slate-700 px-4 py-2 hover:border-cyan-500 hover:text-cyan-400"
            >
              Twitter
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-slate-500">
        © 2026 CareerPilot AI. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
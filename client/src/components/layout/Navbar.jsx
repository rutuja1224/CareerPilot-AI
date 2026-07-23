import Button from "../common/Button";

function Navbar(){
    return (
        <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-slate-950/70 border-b border-slate-800 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

                <h1 className="text-2xl font-bold text-white">
                    Career<span classname="text-cyan-400">Pilot AI</span>
                </h1>

                <div className='flex items-center gap-8 text-slate-300'>
                    <a href="#feature" className="Hover:text-whitw transition">
                        Features
                    </a>

                    <a href="#roadmap" className="hover:text-white transition">
                        RoadMap
                    </a>

                    <a href="#about" className="hover:text-white transition">
                        About
                    </a>
                </div>

                <div className="flex gap-4">
                    <Button variant="outline">Login</Button>
                    <Button variant="primary">
                        Get started
                    </Button>
                </div>

            </div>
            </nav>
    );
}

export default Navbar;
            
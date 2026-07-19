function Navbar(){
    return (
        <nav className="flex justify-between items=center px-8 py-5">
            <h1 className="text-2xl font-bold">careerPilot-AI</h1>
            <div className="flex gap-6">

                <a href="/">Home</a>
                <a href="#features">Features</a>
                <a href="/login">Login</a>
               
                <button className="bg-cyan-500 text-white px-5 py-2 rounded-lg">Register</button>
            </div>
        </nav>
    );
}

export default Navbar;
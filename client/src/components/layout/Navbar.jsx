import { Link } from "react-router-dom";
import Button from "../common/Button";
import {useNavigate} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {

  const navigate=useNavigate();
  const { user, logout } = useAuth();

const isLoggedIn = !!user;

function handleLogout() {
    logout();
    navigate("/login");
}
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">


        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tight"
        >
          <span className="text-white">Career</span>
          <span className="text-cyan-400">Pilot</span>
          <span className="text-blue-500">AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">

          <a
            href="#features"
            className="text-slate-300 hover:text-white transition duration-300"
          >
            Features
          </a>

          <a
            href="#roadmap"
            className="text-slate-300 hover:text-white transition duration-300"
          >
            Roadmap
          </a>

          <a
            href="#about"
            className="text-slate-300 hover:text-white transition duration-300"
          >
            About
          </a>

        </nav>
      <div className="flex items-center gap-4">

    {isLoggedIn ?(
      <>
      <span className="text-sm text-slate-300">
        Welcome, {user?.fullName} 👋
        </span>

        <Button
        variant="outline"
        onClick={handleLogout}
        >
          Logout
        </Button>
        </>
    ):(
      <>
          <Link to="/login">
            <Button variant="outline">
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button>
              Get Started
            </Button>
          </Link>
</>
    )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
import Navbar from "../components/layout/Navbar";
import Button from "../components/common/Button";
import FeatureCard from "../components/common/FeatureCard";

function Home(){
    return (
        <>
        <Navbar />

        <section className="min-h-screen bg-slate-950 text-white flex item-center justify-center p-10 ">
           <div classname="max-w-7xl mx-auto px-8 grid mg:grid-cols-2 gap-10 items-center">

        <div>
            <h1 className="text-xl font-bold leading-tight">Build Your Career
            <span className="text-cyan-400">
                {" "} With AI
            </span>
            </h1>

            <p className="mt-10 text-xl text-state-300">
                CareerPilot AI helps students prepare for placements
                with AI resume analysis, mock interviews,
                skill assessment and personalized learning roadmap.

            </p>

            <div className="mt-20 flex gap-10">

                <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl font-semibold">Get Started</button>
                <button className="border border-slate-600 px-8 py-3 rounded-xl">Explore Features</button>
            </div>
        </div>

         <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full bg-cyan-500/20 flex items-center justify-center mt-10">

                <h2 className="text-5xl"> 🤖</h2>
            </div>

            <section className="bg-slate-950 text-white py-20">

<div className="max-w-7xl mx-auto px-8">

<h2 className="text-4xl font-bold text-center">
Powerful AI Features
</h2>


<div className="grid md:grid-cols-3 gap-8 mt-10">


<FeatureCard
icon="🤖"
title="AI Resume Analyzer"
description="Analyze your resume and get AI based improvement suggestions."
/>


<FeatureCard
icon="🎤"
title="AI Mock Interview"
description="Practice interviews and receive detailed feedback."
/>


<FeatureCard
icon="📚"
title="Learning Roadmap"
description="Get personalized career growth plans."
/>


</div>

</div>

</section>

         </div>
    </div> 
</section>
           
        </>
           
        
    );
}
export default Home;
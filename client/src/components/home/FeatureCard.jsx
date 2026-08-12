import {useNavigate} from "react-router-dom";

function FeatureCard({icon:Icon,title,description}){
  
  const navigate =useNavigate();
  function handleLearnMore(){
    if(title === "AI Resume Analyzer"){
      navigate("/resume");
    }
  }
    return(
        <div className="group relative overflow-hidden rounded-3xl border border-slate-800  bg-slate-900/70 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]">
           <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
        <Icon size={28} />
      </div>

       <h3 className="mt-6 text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-400">
        {description}
      </p>

      <button
        type="button"
                onClick={handleLearnMore}
         className="mt-8 font-semibold text-cyan-400 transition-all group-hover:translate-x-2"
         >
          
        Learn More →
      </button>
        </div>
    )
}

export default FeatureCard;
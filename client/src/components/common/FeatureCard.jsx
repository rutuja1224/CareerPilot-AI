function FeatureCard({title ,description, icon}){
    return (
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:scale-105 transition ">
            <div className="text-4xl">
                {icon}
            </div>
         <h3 className="text-xl font-bold mt-4">
        {title}
      </h3>

      <p className="text-slate-400 mt-3">
        {description}
      </p>

    </div>
  );
}

export default FeatureCard;
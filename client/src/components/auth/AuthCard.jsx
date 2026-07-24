function AuthCard({children}){
    return(
<div className="w-full max-w-md rounded-3xl bg-slate-900/80 p-8  backdrop-blur-xl">            {children}
        </div>
    );
}

export default AuthCard;
function Button ({
    children,
    variant ="primary",
    size="md",
    onClick,
    type="button",
})
{
    const baseStyle="rounded-xl font-semibold transition duration-300";

    const variants={
        primary:
            "bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]",
        secondary:
            "bg-slate-800 text-white hover:bg-slate-700",

        outline:    "border border-slate-700 bg-transparent text-white hover:bg-slate-800",

    };

    const sizes={

        sm:"px-4 py-2 text-sm",
        md:"px-6 py-3",
        lg:"px-8 py-4 text-lg",
    };

    return(
        <button 
        type={type}
        onClick={onClick}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]}`}
        >
            {children}
        </button>
    );
}
export default Button;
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
        "bg-blue-600 hover:bg-blue-700 text-white",

        secondary:
        "bg-slate-800 hover:bg-slate-700 text-white",

        outline:"border border-slate-500 text-white hover:bg-slate-800",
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
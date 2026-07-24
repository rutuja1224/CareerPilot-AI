function AuthButton({
    children,
    type="button",
    onClick,
    disabled=false,
})
{
    return(
        <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition duration-300 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
            {children}
        </button>
    )
}

export default AuthButton;
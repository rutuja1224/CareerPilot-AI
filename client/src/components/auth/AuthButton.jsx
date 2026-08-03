function AuthButton({
    children,
    type="button",
    onClick,
    disabled=false,
    loading=false,
    loadingText="Loading...",
})
{
    return(
        <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition duration-300 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50 item-center"
        >
            {loading ?(
                <div className="flex items-center justify -center gap-2">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent "></div>

                    <span >{loadingText}</span>
                </div>
            ):(
                children
            )}
        </button>
    )
}

export default AuthButton;
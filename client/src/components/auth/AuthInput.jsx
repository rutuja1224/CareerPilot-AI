function AuthInput({
    label,
    type="text",
    placeholder,
    value,
    onChange,
    name,
    error,
}){
    return(
        <div className="mb-5">
            <label
            htmlFor={name}
            className="mb-2 block text-sm font-medium text-slate-300"
            >
                {label}
            </label>

            <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 ${
             error
            ? "border-red-500 focus:border-red-500"
            : "border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        }`}
            />

        {error && (
            <p className="mt-2 text-sm text-red-400">
                {error}
            </p>
        )}
        </div>
    )
}
export default AuthInput;
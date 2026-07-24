function AuthInput({
    label,
    type="text",
    placeholder,
    value,
    onChange,
    name,
}){
    return(
        <div className="mb-5">
            <label
            htmlform={name}
            className="mb-2 bloack text-sm font-medium text-slate-300"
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
            className="w-full rounded-xl border border-s;late-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />

        </div>
    )
}
export default AuthInput;
function NotFound() {
    return (
        <div className="flex min-h-screen items-center bg-[#020617] text-white">
            <div className="text-center">
                <h1 className="text-7xl font-bold text-cyan-400">404</h1>


                <h2 className="mt-4 text-3xl font-semibold">
                    Page Not Found
                </h2>

                <p className="mt-3 text-slate-400">
                    The page you are looking for doesn't exist.
                </p>

                <a
                    href="/"
                    className="mt-8 inline-block rounded-xl bg-cyan-500 px-6 py-3 font-medium text-white transition hover:bg-cyan-600"
                >
                    Go Home
                </a>
            </div>
        </div>
    );
}

export default NotFound;
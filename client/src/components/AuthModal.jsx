function AuthModal({
    showAuth,
    setShowAuth,
    authMode,
    setAuthMode,
    authName,
    setAuthName,
    authEmail,
    setAuthEmail,
    authPassword,
    setAuthPassword,
    authError,
    authLoading,
    handleAuth
}) {
    if (!showAuth) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-md rounded-2xl border border-blue-500/20 bg-[#111725] p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {authMode === "login" ? "Welcome Back" : "Create Account"}
                    </h2>

                    <button
                        onClick={() => setShowAuth(false)}
                        className="text-xl text-slate-400 hover:text-white"
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-[#0c1220] p-1">
                    <button
                        onClick={() => {
                            setAuthMode("login");
                            setAuthError("");
                        }}
                        className={`rounded-lg py-2 text-sm font-semibold ${authMode === "login"
                                ? "bg-blue-600 text-white"
                                : "text-slate-400"
                            }`}
                    >
                        Login
                    </button>

                    <button
                        onClick={() => {
                            setAuthMode("signup");
                            setAuthError("");
                        }}
                        className={`rounded-lg py-2 text-sm font-semibold ${authMode === "signup"
                                ? "bg-blue-600 text-white"
                                : "text-slate-400"
                            }`}
                    >
                        Signup
                    </button>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                    {authMode === "signup" && (
                        <input
                            type="text"
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            placeholder="Your name"
                            required
                            className="w-full rounded-xl border border-white/10 bg-[#0c1220] p-3 text-white outline-none focus:border-blue-500"
                        />
                    )}

                    <input
                        type="email"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="Email address"
                        required
                        className="w-full rounded-xl border border-white/10 bg-[#0c1220] p-3 text-white outline-none focus:border-blue-500"
                    />

                    <input
                        type="password"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="Password (minimum 6 characters)"
                        minLength={6}
                        required
                        className="w-full rounded-xl border border-white/10 bg-[#0c1220] p-3 text-white outline-none focus:border-blue-500"
                    />

                    {authError && (
                        <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                            {authError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-500 disabled:opacity-50"
                    >
                        {authLoading
                            ? "Please wait..."
                            : authMode === "login"
                                ? "Login"
                                : "Create Account"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AuthModal;
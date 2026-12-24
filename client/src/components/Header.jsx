
import {
    Bell,
    Wifi,
    WifiOff,
    UserCircle2,
    Menu
} from "lucide-react";

function Header({
    connection,
    user,
    setUser,
    setAuthError,
    setShowAuth,
    setMobileOpen
}) {
    const connected = connection === "connected";

    return (
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-3 border-b border-white/5 bg-[#080d19]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

            {/* Left section */}
            <div className="flex min-w-0 items-center gap-3">

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMobileOpen?.(true)}
                    aria-label="Open navigation menu"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-slate-300 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white lg:hidden"
                >
                    <Menu size={20} />
                </button>

                <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[2px] text-blue-400">
                        Welcome to Krikbuzz
                    </p>

                    <h2 className="mt-1 truncate text-lg font-black tracking-tight text-white sm:text-xl">
                        Cricket Central
                    </h2>
                </div>
            </div>

            {/* Right section */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">

                {/* WebSocket status */}
                <div
                    className={`hidden items-center gap-2 rounded-full border px-3 py-2 sm:flex ${connected
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-red-500/20 bg-red-500/10 text-red-400"
                        }`}
                >
                    {connected ? (
                        <Wifi size={14} />
                    ) : (
                        <WifiOff size={14} />
                    )}

                    <span className="text-[10px] font-bold tracking-wider">
                        {connected
                            ? "LIVE CONNECTED"
                            : connection?.toUpperCase() || "DISCONNECTED"}
                    </span>
                </div>

                {/* Notification button */}
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-slate-400 transition hover:border-blue-500/30 hover:text-white"
                >
                    <Bell size={18} />
                </button>

                {/* User authentication */}
                {user ? (
                    <button
                        type="button"
                        onClick={() => {
                            localStorage.removeItem("krikbuzz_token");
                            localStorage.removeItem("krikbuzz_user");
                            setUser(null);
                        }}
                        className="flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2 transition hover:bg-blue-500/20 sm:px-4"
                    >
                        <UserCircle2
                            size={18}
                            className="text-blue-400"
                        />

                        <span className="max-w-24 truncate text-xs font-bold text-blue-300 sm:max-w-none">
                            {user.name?.split(" ")[0] || "Logout"}
                        </span>

                        <span className="hidden text-xs text-slate-400 sm:inline">
                            · Logout
                        </span>
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => {
                            setAuthError("");
                            setShowAuth(true);
                        }}
                        className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-110 sm:px-4 sm:text-sm"
                    >
                        Login / Signup
                    </button>
                )}
            </div>
        </header>
    );
}

export default Header;

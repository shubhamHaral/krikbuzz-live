
import {
    Activity,
    ChevronRight,
    Home,
    MessageCircle,
    Radio,
    Sparkles,
    Trophy,
    Zap,
    X
} from "lucide-react";

const navigation = [
    { name: "Dashboard", icon: Home },
    { name: "Live Matches", icon: Radio },
    { name: "Predictions", icon: Zap },
    { name: "Leaderboard", icon: Trophy },
    { name: "Fan Community", icon: MessageCircle }
];

function Sidebar({ activeSection, setActiveSection, mobileOpen, setMobileOpen }) {
    const handleNavigation = (name) => {
        setActiveSection(name);

        if (setMobileOpen) {
            setMobileOpen(false);
        }
    };

    return (
        <>
            {/* Mobile backdrop */}
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-white/5 bg-[#0c101b] p-5 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:translate-x-0 lg:p-6 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                }`}>

                {/* Logo */}
                <div className="mb-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-900/30">
                            <Activity size={23} />
                        </div>

                        <div>
                            <h1 className="text-xl font-black tracking-tight text-white">
                                KRIK<span className="text-blue-400">BUZZ</span>
                            </h1>

                            <p className="text-[9px] tracking-[3px] text-slate-500">
                                LIVE CRICKET HUB
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen?.(false)}
                        aria-label="Close sidebar"
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                    Main Menu
                </p>

                <nav className="space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = activeSection === item.name;

                        return (
                            <button
                                key={item.name}
                                type="button"
                                onClick={() => handleNavigation(item.name)}
                                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm transition duration-200 ${active
                                    ? "border border-blue-500/20 bg-blue-500/10 font-bold text-blue-400 shadow-lg shadow-blue-950/10"
                                    : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon
                                    size={19}
                                    className={active ? "text-blue-400" : "text-slate-500 group-hover:text-white"}
                                />

                                <span className="flex-1 text-left">
                                    {item.name}
                                </span>

                                {active && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* AI assistant card */}
                <div className="mt-auto rounded-2xl border border-blue-500/20 bg-linear-to-br from-blue-500/10 to-purple-500/5 p-4">
                    <Sparkles className="mb-3 text-blue-400" size={22} />

                    <p className="font-bold text-white">
                        AI Match Assistant
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                        Get insights and answers about the live match.
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            handleNavigation("Dashboard");
                            setTimeout(() => {
                                document.getElementById("ai-match-assistant")?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "center"
                                });
                            }, 100);
                        }}
                        className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-400 transition hover:text-blue-300"
                    >
                        Explore AI
                        <ChevronRight size={15} />
                    </button>
                </div>

                <p className="mt-5 text-center text-[10px] text-slate-600">
                    KRIKBUZZ LIVE · CRICKET HUB
                </p>
            </aside>
        </>
    );
}

export default Sidebar;

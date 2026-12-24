
function Scoreboard({
    match,
    innings,
    loading,
    runs,
    wickets,
    overs,
    runRate
}) {
    const isLive = match?.status?.toLowerCase() === "live";

    return (
        <section className="relative isolate overflow-hidden rounded-3xl border border-blue-500/20 bg-[#0c1428] shadow-2xl shadow-blue-950/30">

            {/* Stadium background lighting */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(37,99,235,0.22),transparent_55%)]" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />

            <div className="relative p-5 sm:p-7 lg:p-9">

                {/* Match header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[3px] text-blue-400 sm:text-xs">
                            International Cricket
                        </p>

                        <h2 className="mt-2 text-base font-bold text-white sm:text-lg">
                            {match?.teamA || "India"} vs {match?.teamB || "Australia"}
                        </h2>

                        <p className="mt-1 text-xs text-slate-400">
                            {match?.format || "T20"} · Live Match Centre
                        </p>
                    </div>

                    <div className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold tracking-wider ${isLive
                        ? "border-red-500/30 bg-red-500/10 text-red-400"
                        : "border-white/10 bg-white/5 text-slate-400"
                        }`}>
                        <span className={`h-2 w-2 rounded-full ${isLive ? "animate-pulse bg-red-400" : "bg-slate-500"
                            }`} />
                        {match?.status?.toUpperCase() || "LOADING"}
                    </div>
                </div>

                {/* Teams and central score */}
                <div className="grid grid-cols-1 items-center gap-7 py-8 md:grid-cols-[1fr_auto_1fr] md:gap-5 lg:py-10">

                    {/* Team A */}
                    <div className="flex items-center justify-center gap-4 md:justify-start">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-4xl shadow-lg shadow-blue-500/10 sm:h-20 sm:w-20 sm:text-5xl">
                            🇮🇳
                        </div>

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                                Team A
                            </p>
                            <h3 className="mt-1 text-xl font-black text-white sm:text-2xl">
                                {match?.teamA || "India"}
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                                The Men in Blue
                            </p>
                        </div>
                    </div>

                    {/* Central score */}
                    <div className="order-first rounded-2xl border border-blue-400/20 bg-[#080e1d]/80 px-5 py-6 text-center shadow-xl shadow-blue-950/30 md:order-0 md:min-w-72.5 lg:min-w-87.5">
                        <p className="text-[10px] font-bold uppercase tracking-[3px] text-slate-400">
                            {innings?.battingTeam || "Current Innings"}
                        </p>

                        <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
                            <span className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                                {loading ? "--" : runs}
                            </span>

                            <span className="text-3xl font-light text-slate-600 sm:text-4xl">
                                /
                            </span>

                            <span className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                                {loading ? "--" : wickets}
                            </span>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
                            <span className="rounded-lg bg-white/5 px-3 py-2">
                                Overs <strong className="ml-1 text-white">
                                    {loading ? "--" : overs}
                                </strong>
                            </span>

                            <span className="rounded-lg bg-white/5 px-3 py-2">
                                RR <strong className="ml-1 text-blue-400">{runRate}</strong>
                            </span>
                        </div>
                    </div>

                    {/* Team B */}
                    <div className="flex items-center justify-center gap-4 md:justify-end">
                        <div className="text-right">
                            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                                Team B
                            </p>
                            <h3 className="mt-1 text-xl font-black text-white sm:text-2xl">
                                {match?.teamB || "Australia"}
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                                The Aussies
                            </p>
                        </div>

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-4xl shadow-lg shadow-purple-500/10 sm:h-20 sm:w-20 sm:text-5xl">
                            🇦🇺
                        </div>
                    </div>
                </div>

                {/* Bottom match information */}
                <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                    <div className="rounded-xl bg-white/3 p-3 text-center sm:text-left">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                            Match Format
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-200">
                            {match?.format || "T20"}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white/3 p-3 text-center">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                            Batting Team
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-200">
                            {innings?.battingTeam || "--"}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white/3 p-3 text-center sm:text-right">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                            Match Status
                        </p>
                        <p className="mt-1 text-sm font-bold text-emerald-400">
                            {match?.status?.toUpperCase() || "LOADING"}
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Scoreboard;

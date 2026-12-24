
import { Crown, Trophy, Users } from "lucide-react";

function PredictionLeaderboard({ leaderboard }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-yellow-500/20 bg-[#111827]">

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/5 p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10">
                        <Crown size={20} className="text-yellow-400" />
                    </div>

                    <div>
                        <h3 className="font-bold text-white">
                            Prediction Leaderboard
                        </h3>
                        <p className="mt-1 text-[11px] text-slate-500">
                            Top cricket predictors
                        </p>
                    </div>
                </div>

                <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-bold text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    LIVE
                </span>
            </div>

            <div className="p-4 sm:p-5">

                {!leaderboard || leaderboard.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0b1220] px-4 py-9 text-center">
                        <Users size={28} className="mb-3 text-slate-600" />

                        <p className="text-sm font-semibold text-slate-300">
                            No scored predictions yet
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                            Be the first champion!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2.5">

                        {leaderboard.slice(0, 10).map((fan, index) => (
                            <div
                                key={fan.userId || index}
                                className={`flex items-center gap-3 rounded-xl border p-3 transition ${index === 0
                                        ? "border-yellow-500/20 bg-yellow-500/8"
                                        : "border-white/5 bg-[#0b1220] hover:border-white/10"
                                    }`}
                            >
                                {/* Rank */}
                                <div className="flex w-7 shrink-0 justify-center">
                                    {index === 0 ? (
                                        <span className="text-xl">🥇</span>
                                    ) : index === 1 ? (
                                        <span className="text-xl">🥈</span>
                                    ) : index === 2 ? (
                                        <span className="text-xl">🥉</span>
                                    ) : (
                                        <span className="text-xs font-bold text-slate-500">
                                            #{index + 1}
                                        </span>
                                    )}
                                </div>

                                {/* Avatar */}
                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-black ${index === 0
                                        ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
                                        : "border-blue-500/20 bg-blue-500/10 text-blue-400"
                                    }`}>
                                    {fan.name?.[0]?.toUpperCase() || "F"}
                                </div>

                                {/* Fan details */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold text-white">
                                        {fan.name || "Fan"}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {fan.predictions || 0} scored predictions
                                    </p>
                                </div>

                                {/* Points */}
                                <div className="shrink-0 text-right">
                                    <p className={`text-sm font-black ${index === 0
                                            ? "text-yellow-400"
                                            : "text-slate-200"
                                        }`}>
                                        {fan.points ?? 0}
                                    </p>

                                    <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                                        Points
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/5 pt-4">
                    <Trophy size={14} className="text-yellow-500" />
                    <p className="text-[10px] text-slate-500">
                        Compete with fans and climb the rankings
                    </p>
                </div>
            </div>
        </section>
    );
}

export default PredictionLeaderboard;

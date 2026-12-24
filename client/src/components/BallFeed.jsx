
import { Activity, CircleDot, Radio } from "lucide-react";

function BallFeed({ recentBalls, loading, getBallResult, getBallColor }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-blue-500/10 bg-[#101827]">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 p-5">
                <div>
                    <div className="flex items-center gap-2">
                        <Activity size={18} className="text-blue-400" />
                        <h3 className="font-bold text-white">
                            Ball-by-Ball Feed
                        </h3>
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                        Latest deliveries and match commentary
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-bold tracking-wider text-emerald-400">
                        LIVE UPDATES
                    </span>
                </div>
            </div>

            <div className="p-4 sm:p-5">

                {recentBalls.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0b1220] px-4 py-12 text-center">
                        <Radio size={30} className="mb-3 text-slate-600" />

                        <p className="text-sm font-semibold text-slate-300">
                            {loading
                                ? "Loading deliveries..."
                                : "Waiting for the first delivery..."}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                            New ball updates will appear here.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Ball result timeline */}
                        <div className="mb-5">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                                Recent deliveries
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {recentBalls.map((ball) => (
                                    <div
                                        key={ball.seq}
                                        title={`Over ${ball.over - 1}.${ball.ballInOver}`}
                                        className={`flex h-11 min-w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0b1220] px-3 text-sm font-black ${getBallColor(ball)}`}
                                    >
                                        {getBallResult(ball)}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Commentary list */}
                        <div className="space-y-3">
                            {recentBalls.map((ball) => (
                                <article
                                    key={`commentary-${ball.seq}`}
                                    className="flex gap-3 rounded-xl border border-white/5 bg-[#0b1220] p-3 transition hover:border-blue-500/20 sm:gap-4 sm:p-4"
                                >
                                    <div className="flex w-10 shrink-0 flex-col items-center">
                                        <span className="text-xs font-bold text-slate-500">
                                            {ball.over - 1}.{ball.ballInOver}
                                        </span>

                                        <span className={`mt-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-black ${getBallColor(ball)}`}>
                                            {getBallResult(ball)}
                                        </span>
                                    </div>

                                    <div className="min-w-0 flex-1 border-l border-white/10 pl-3 sm:pl-4">
                                        <p className="text-sm leading-6 text-slate-300">
                                            {ball.commentary ||
                                                (ball.wicket
                                                    ? "Wicket recorded."
                                                    : `${ball.totalRuns} run(s) recorded.`)}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                                            <span>{ball.batter}</span>
                                            <CircleDot size={10} />
                                            <span>Bowler: {ball.bowler}</span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

export default BallFeed;

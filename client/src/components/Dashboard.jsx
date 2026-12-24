
import Scoreboard from "./Scoreboard";
import LiveStats from "./LiveStats";
import BallFeed from "./BallFeed";
import DashboardRightColumn from "./DashboardRightColumn";

function Dashboard({
    match,
    innings,
    loading,
    runs,
    wickets,
    overs,
    runRate,
    recentBalls,
    getBallResult,
    getBallColor,
    predictionBucket,
    setPredictionBucket,
    handlePrediction,
    predictionLoading,
    predictionMessage,
    setPredictionMessage,
    question,
    setQuestion,
    answer,
    askLoading,
    handleAskMatch,
    chatError,
    leaderboard
}) {
    return (
        <main className="mx-auto w-full max-w-[1800px] space-y-6 p-4 sm:p-5 xl:p-7">

            {/* Dashboard heading */}
            <section className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-xs font-bold tracking-[2px] text-emerald-400">
                            LIVE MATCH CENTRE
                        </span>
                    </div>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Match Dashboard
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Follow every moment of the game in real time.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>

                    <span className="text-xs font-bold tracking-wider text-emerald-400">
                        {match?.status?.toUpperCase() || "LOADING"}
                    </span>
                </div>
            </section>

            {/* Main scoreboard */}
            <section
                id="live-matches-section"
                className="scroll-mt-24"
            >
                <Scoreboard
                    match={match}
                    innings={innings}
                    loading={loading}
                    runs={runs}
                    wickets={wickets}
                    overs={overs}
                    runRate={runRate}
                />
            </section>

            {/* Live statistics */}
            <section>
                <LiveStats
                    runs={runs}
                    wickets={wickets}
                    overs={overs}
                    runRate={runRate}
                    loading={loading}
                />
            </section>

            {/* Main content and right sidebar */}
            <section className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-12">

                {/* Ball-by-ball section */}
                <div className="min-w-0 2xl:col-span-8">
                    <BallFeed
                        recentBalls={recentBalls}
                        loading={loading}
                        getBallResult={getBallResult}
                        getBallColor={getBallColor}
                    />
                </div>

                {/* Predictions, AI and leaderboard */}
                <aside
                    id="ai-match-assistant"
                    className="min-w-0 scroll-mt-24 2xl:col-span-4"
                >
                    <DashboardRightColumn
                        predictionBucket={predictionBucket}
                        setPredictionBucket={setPredictionBucket}
                        setPredictionMessage={setPredictionMessage}
                        handlePrediction={handlePrediction}
                        predictionLoading={predictionLoading}
                        predictionMessage={predictionMessage}
                        match={match}
                        question={question}
                        setQuestion={setQuestion}
                        answer={answer}
                        askLoading={askLoading}
                        handleAskMatch={handleAskMatch}
                        chatError={chatError}
                        leaderboard={leaderboard}
                    />
                </aside>

            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 pt-5 text-center text-xs text-slate-500">
                KRIKBUZZ LIVE <span className="mx-2 text-blue-400">•</span>
                Real-time cricket experience powered by AI
            </footer>

        </main>
    );
}

export default Dashboard;

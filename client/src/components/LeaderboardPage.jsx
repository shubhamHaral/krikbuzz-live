
import PredictionLeaderboard from "./PredictionLeaderboard";

function LeaderboardPage({ leaderboard }) {
    return (
        <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">

            <div>
                <p className="text-sm font-medium text-emerald-400">
                    KRIKBUZZ LIVE
                </p>

                <h1 className="mt-2 text-3xl font-bold text-white">
                    Leaderboard
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                    Track fan rankings and prediction points.
                </p>
            </div>

            <section>
                <PredictionLeaderboard
                    leaderboard={leaderboard}
                />
            </section>

        </main>
    );
}

export default LeaderboardPage;

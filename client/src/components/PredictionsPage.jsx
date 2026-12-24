
import PredictionCard from "./PredictionCard";
import PredictionLeaderboard from "./PredictionLeaderboard";

function PredictionsPage({
    match,
    predictionBucket,
    setPredictionBucket,
    setPredictionMessage,
    handlePrediction,
    predictionLoading,
    predictionMessage,
    leaderboard
}) {
    return (
        <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">

            <div>
                <p className="text-sm font-medium text-emerald-400">
                    KRIKBUZZ LIVE
                </p>

                <h1 className="mt-2 text-3xl font-bold text-white">
                    Match Predictions
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                    Predict the next over and compete with other fans.
                </p>
            </div>

            <section>
                <PredictionCard
                    predictionBucket={predictionBucket}
                    setPredictionBucket={setPredictionBucket}
                    setPredictionMessage={setPredictionMessage}
                    handlePrediction={handlePrediction}
                    predictionLoading={predictionLoading}
                    predictionMessage={predictionMessage}
                    match={match}
                />
            </section>

            <section>
                <PredictionLeaderboard
                    leaderboard={leaderboard}
                />
            </section>

        </main>
    );
}

export default PredictionsPage;

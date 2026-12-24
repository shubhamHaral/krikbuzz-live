
import PredictionCard from "./PredictionCard";
import AskMatchAI from "./AskMatchAI";
import PredictionLeaderboard from "./PredictionLeaderboard";

function DashboardRightColumn({
    predictionBucket,
    setPredictionBucket,
    setPredictionMessage,
    handlePrediction,
    predictionLoading,
    predictionMessage,
    match,
    question,
    setQuestion,
    answer,
    askLoading,
    handleAskMatch,
    chatError,
    leaderboard
}) {
    return (
        <div className="space-y-6">

            {/* Predictions */}
            <section id="predictions-section" className="scroll-mt-24">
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

            {/* AI Match Assistant */}
            <section id="ai-assistant-section" className="scroll-mt-24">
                <AskMatchAI
                    question={question}
                    setQuestion={setQuestion}
                    answer={answer}
                    askLoading={askLoading}
                    handleAskMatch={handleAskMatch}
                    chatError={chatError}
                />
            </section>

            {/* Leaderboard */}
            <section id="leaderboard-section" className="scroll-mt-24">
                <PredictionLeaderboard
                    leaderboard={leaderboard}
                />
            </section>

        </div>
    );
}

export default DashboardRightColumn;

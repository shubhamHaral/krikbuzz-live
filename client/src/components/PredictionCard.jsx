
import { Trophy, Sparkles, Target } from "lucide-react";

function PredictionCard({
    predictionBucket,
    setPredictionBucket,
    setPredictionMessage,
    handlePrediction,
    predictionLoading,
    predictionMessage,
    match
}) {
    const buckets = [
        { value: "0-5", label: "0–5", description: "Low" },
        { value: "6-10", label: "6–10", description: "Medium" },
        { value: "11+", label: "11+", description: "High" }
    ];

    return (
        <section className="relative overflow-hidden rounded-2xl border border-yellow-500/20 bg-[#111827]">

            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-yellow-500/10 blur-3xl" />

            <div className="relative p-5">

                {/* Header */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10">
                            <Trophy size={20} className="text-yellow-400" />
                        </div>

                        <div>
                            <h3 className="font-bold text-white">
                                Predict the Over
                            </h3>
                            <p className="mt-1 text-[11px] text-slate-500">
                                Match prediction challenge
                            </p>
                        </div>
                    </div>

                    <Sparkles size={19} className="text-yellow-400" />
                </div>

                <div className="my-5 h-px bg-white/5" />

                <p className="text-sm leading-6 text-slate-400">
                    How many runs will be scored in the upcoming over?
                </p>

                {/* Prediction options */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                    {buckets.map((bucket) => {
                        const selected = predictionBucket === bucket.value;

                        return (
                            <button
                                key={bucket.value}
                                type="button"
                                onClick={() => {
                                    setPredictionBucket(bucket.value);
                                    setPredictionMessage("");
                                }}
                                className={`rounded-xl border px-2 py-3 text-center transition duration-200 ${selected
                                    ? "border-yellow-400 bg-yellow-400/15 shadow-lg shadow-yellow-500/5"
                                    : "border-white/10 bg-[#0b1220] hover:border-yellow-500/40 hover:bg-yellow-500/5"
                                    }`}
                            >
                                <span className={`block text-base font-black ${selected ? "text-yellow-300" : "text-slate-300"
                                    }`}>
                                    {bucket.label}
                                </span>

                                <span className="mt-1 block text-[10px] text-slate-500">
                                    {bucket.description}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Submit */}
                <button
                    type="button"
                    onClick={handlePrediction}
                    disabled={predictionLoading || !match || !predictionBucket}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-yellow-500 to-amber-400 px-4 py-3 text-sm font-extrabold text-[#17120a] shadow-lg shadow-yellow-500/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {predictionLoading ? (
                        <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                            Submitting...
                        </>
                    ) : (
                        <>
                            <Target size={17} />
                            Submit Prediction
                        </>
                    )}
                </button>

                {/* Result message */}
                {predictionMessage && (
                    <div className="mt-4 rounded-xl border border-yellow-500/15 bg-yellow-500/5 p-3">
                        <p className="text-xs leading-5 text-slate-300">
                            {predictionMessage}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}

export default PredictionCard;


import {  Sparkles, BrainCircuit, Send } from "lucide-react";

function AskMatchAI({
    question,
    setQuestion,
    answer,
    askLoading,
    handleAskMatch,
    chatError
}) {
    return (
        <section className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-[#111827]">

            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative p-5">

                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10">
                        <BrainCircuit size={21} className="text-purple-400" />
                    </div>

                    <div>
                        <h3 className="font-bold text-white">
                            Ask the Match AI
                        </h3>
                        <p className="mt-1 text-[11px] text-purple-400">
                            Your intelligent cricket assistant
                        </p>
                    </div>

                    <Sparkles size={18} className="ml-auto text-purple-400" />
                </div>

                <div className="my-5 h-px bg-white/5" />

                <p className="mb-4 text-sm leading-6 text-slate-400">
                    Ask anything about the current score, wickets, overs or match events.
                </p>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleAskMatch();
                    }}
                >
                    {chatError && (
                        <p className="mb-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-3 text-xs leading-5 text-red-400">
                            {chatError}
                        </p>
                    )}

                    {/* Question input */}
                    <div className="rounded-xl border border-white/10 bg-[#0b1220] transition focus-within:border-purple-500/50">
                        <textarea
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="What is the current score?"
                            maxLength={500}
                            rows={3}
                            className="w-full resize-none bg-transparent p-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500"
                        />

                        <div className="flex items-center justify-between border-t border-white/5 px-3 py-2">
                            <span className="text-[10px] text-slate-500">
                                {question.length}/500 characters
                            </span>

                            <span className="text-[10px] text-purple-400">
                                AI Powered
                            </span>
                        </div>
                    </div>

                    {/* Ask button */}
                    <button
                        type="submit"
                        disabled={askLoading || !question.trim()}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {askLoading ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Thinking...
                            </>
                        ) : (
                            <>
                                <Send size={16} />
                                Ask Match AI
                            </>
                        )}
                    </button>
                </form>

                {/* AI answer */}
                {answer && (
                    <div className="mt-4 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
                        <div className="mb-3 flex items-center gap-2">
                            <Sparkles size={15} className="text-purple-400" />
                            <p className="text-[10px] font-bold uppercase tracking-[2px] text-purple-400">
                                Match AI Answer
                            </p>
                        </div>

                        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">
                            {answer}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}

export default AskMatchAI;

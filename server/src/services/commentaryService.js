
const { GoogleGenAI } = require("@google/genai");

const ai = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    })
    : null;

let geminiUnavailable = false;

const fallbackCommentary = (ball) => {
    if (ball.wicket) return "WICKET! The batter is dismissed!";
    if (ball.extraType === "wide") {
        return `Wide delivery. ${ball.extras} extra run${ball.extras === 1 ? "" : "s"} awarded.`;
    }

    if (ball.extraType === "no-ball") {
        return `No-ball. ${ball.extras} extra run${ball.extras === 1 ? "" : "s"} awarded.`;
    }
    if (ball.totalRuns === 6) return "That's a massive six! Brilliant hitting.";
    if (ball.totalRuns === 4) return "FOUR! Beautifully played to the boundary.";
    if (ball.totalRuns === 0) return "Dot ball! Excellent bowling.";

    return `${ball.totalRuns} run${ball.totalRuns === 1 ? "" : "s"} taken.`;
};

const generateCommentary = async (ball) => {
    if (!ai || geminiUnavailable) {
        return fallbackCommentary(ball);
    }
    if (
        ball.wicket ||
        ball.extraType === "wide" ||
        ball.extraType === "no-ball" ||
        ball.totalRuns === 4 ||
        ball.totalRuns === 6
    ) {
        return fallbackCommentary(ball);
    }

    try {
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
            contents: `
Write one short cricket commentary sentence.

Use ONLY these facts:
Batter: ${ball.batter}
Bowler: ${ball.bowler}
Runs: ${ball.runs}
Extras: ${ball.extras}
Total runs: ${ball.totalRuns}
Wicket: ${ball.wicket}
Dismissal: ${ball.dismissalType || "None"}

Do not assume how the batter hit the ball.
Do not invent player actions, fielding events, match statistics,
or events that are not explicitly provided.
Do not describe a boundary unless total runs are exactly 4 or 6
and there are no contradictory facts.
Use only the supplied data.
Return only one short sentence.
`
        });

        const commentary = response.text?.trim();

        return commentary
            ? commentary.replace(/\s+/g, " ").slice(0, 250)
            : fallbackCommentary(ball);

    } catch (error) {
        geminiUnavailable = true;

        console.error(
            "Gemini commentary unavailable. Using fallback commentary."
        );

        return fallbackCommentary(ball);
    }
};

module.exports = { generateCommentary };

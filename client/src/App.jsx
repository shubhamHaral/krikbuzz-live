
import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import AuthModal from "./components/AuthModal";
import FanCommunity from "./components/FanCommunity";
import Dashboard from "./components/Dashboard";
import PredictionsPage from "./components/PredictionsPage";
import LeaderboardPage from "./components/LeaderboardPage";
import LiveMatchesPage from "./components/LiveMatchesPage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const WS_URL =
  import.meta.env.VITE_WS_URL ||
  "ws://localhost:5000/ws?matchId=demo";

function App() {
  // Core Match & Navigation State
  const [match, setMatch] = useState(null);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [navigationRequest, setNavigationRequest] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [balls, setBalls] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [connection, setConnection] = useState("connecting");
  const [loading, setLoading] = useState(true);

  // Fan Community / Chat State
  const [chatMessages, setChatMessages] = useState([]);
  const [onlineFans, setOnlineFans] = useState(0);
  const [chatText, setChatText] = useState("");
  const [typingUser, setTypingUser] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistoryLoading, setChatHistoryLoading] = useState(false);
  const [chatError, setChatError] = useState("");
  const [messageStatus, setMessageStatus] = useState("");
  const [activeReactionPicker, setActiveReactionPicker] = useState(null);

  // Ask Match AI State
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [askLoading, setAskLoading] = useState(false);

  // Authentication State
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("krikbuzz_user") || "null")
  );
  const [authMode, setAuthMode] = useState("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  // Match Predictions State
  const [predictionBucket, setPredictionBucket] = useState("6-10");
  const [predictionMessage, setPredictionMessage] = useState("");
  const [predictionLoading, setPredictionLoading] = useState(false);

  // Refs
  const chatEndRef = useRef(null);
  const lastTypingSentRef = useRef(0);
  const typingTimeoutRef = useRef(null);
  const lastSeq = useRef(0);

  // Derived Match Data
  const innings = match?.innings?.[match.currentInnings - 1];
  const runs = innings?.runs ?? 0;
  const wickets = innings?.wickets ?? 0;
  const legalBalls = innings?.legalBalls ?? 0;

  const overs = `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`;

  const runRate =
    legalBalls > 0
      ? (runs / (legalBalls / 6)).toFixed(2)
      : "0.00";

  // Show only deliveries from the current cycle and innings
  const recentBalls = balls
    .filter(
      (ball) =>
        Number(ball.cycle) === Number(match?.currentCycle) &&
        Number(ball.innings) === Number(match?.currentInnings)
    )
    .sort((a, b) => b.seq - a.seq)
    .slice(0, 8);

  const getBallResult = (ball) => {
    if (ball.wicket) return "W";
    if (ball.extraType === "wide") return "WD";
    if (ball.extraType === "no-ball") return "NB";
    return String(ball.totalRuns);
  };

  const getBallColor = (ball) => {
    if (ball.wicket) return "text-red-400";
    if (ball.totalRuns === 6) return "text-emerald-400";
    if (ball.totalRuns === 4) return "text-blue-400";
    return "text-slate-200";
  };

  // Data Loaders
  const loadMatch = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/matches/demo`);
      setMatch(response.data.match);
    } catch (error) {
      console.error("Match loading error:", error.message);
    }
  }, []);

  const loadChatMessages = useCallback(async () => {
    setChatHistoryLoading(true);

    try {
      const response = await axios.get(`${API_URL}/matches/demo/chat`);
      setChatMessages(response.data.messages || []);
      setChatError("");
    } catch (error) {
      console.error("Chat loading error:", error.message);
      setChatError("Unable to load chat messages.");
    } finally {
      setChatHistoryLoading(false);
    }
  }, []);

  const loadBalls = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/matches/demo/balls?since=0`
      );

      const receivedBalls = response.data.balls || [];

      setBalls(receivedBalls);

      if (receivedBalls.length > 0) {
        lastSeq.current = Math.max(
          lastSeq.current,
          ...receivedBalls.map((ball) => Number(ball.seq))
        );
      }
    } catch (error) {
      console.error("Ball feed loading error:", error.message);
    }
  }, []);

  const loadLeaderboard = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/matches/demo/leaderboard`
      );

      setLeaderboard(response.data.leaderboard || []);
    } catch (error) {
      console.error("Leaderboard loading error:", error.message);
    }
  }, []);

  // Ask Match AI
  const handleAskMatch = async () => {
    if (!question.trim()) return;

    try {
      setAskLoading(true);
      setAnswer("");

      const response = await axios.post(
        `${API_URL}/matches/demo/ask`,
        {
          question: question.trim(),
        }
      );

      setAnswer(response.data.answer);
    } catch (error) {
      setAnswer(
        error.response?.data?.message ||
        "Unable to get an answer right now."
      );
    } finally {
      setAskLoading(false);
    }
  };

  // Authentication
  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {
      const endpoint =
        authMode === "login" ? "/auth/login" : "/auth/signup";

      const payload =
        authMode === "login"
          ? { email: authEmail, password: authPassword }
          : {
            name: authName,
            email: authEmail,
            password: authPassword,
          };

      const response = await axios.post(
        `${API_URL}${endpoint}`,
        payload
      );

      localStorage.setItem("krikbuzz_token", response.data.token);
      localStorage.setItem(
        "krikbuzz_user",
        JSON.stringify(response.data.user)
      );

      setUser(response.data.user);
      setShowAuth(false);
      setAuthPassword("");
    } catch (error) {
      setAuthError(
        error.response?.data?.message ||
        "Authentication failed. Please try again."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  // Predictions
  const handlePrediction = async () => {
    if (!user) {
      setShowAuth(true);
      setAuthMode("login");
      return;
    }

    if (!innings || !match) return;

    const token = localStorage.getItem("krikbuzz_token");

    if (!token) {
      setShowAuth(true);
      setAuthMode("login");
      return;
    }

    try {
      setPredictionLoading(true);
      setPredictionMessage("");

      let nextOver = Math.floor(innings.legalBalls / 6) + 1;

      const ballsResponse = await axios.get(
        `${API_URL}/matches/demo/balls`
      );

      const fetchedBalls = ballsResponse.data.balls || [];

      const currentOverStarted = fetchedBalls.some(
        (ball) =>
          Number(ball.cycle) === Number(match.currentCycle) &&
          Number(ball.innings) === Number(match.currentInnings) &&
          Number(ball.over) === nextOver
      );

      if (currentOverStarted) {
        nextOver += 1;
      }

      console.log("Upcoming Over:", nextOver);

      if (nextOver > 20) {
        setPredictionMessage("No more overs available.");
        return;
      }

      const response = await axios.post(
        `${API_URL}/matches/demo/predictions`,
        {
          innings: match.currentInnings,
          over: nextOver,
          bucket: predictionBucket,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPredictionMessage(response.data.message);
    } catch (error) {
      console.error(
        "Prediction error:",
        error.response?.status,
        error.response?.data || error.message
      );

      setPredictionMessage(
        error.response?.data?.message ||
        "Unable to submit prediction."
      );
    } finally {
      setPredictionLoading(false);
    }
  };

  // Chat Typing
  const handleTyping = async () => {
    const token = localStorage.getItem("krikbuzz_token");

    if (!token || Date.now() - lastTypingSentRef.current < 2000) {
      return;
    }

    lastTypingSentRef.current = Date.now();

    try {
      await axios.post(
        `${API_URL}/matches/demo/chat/typing`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error(
        "Typing API failed:",
        error.response?.status,
        error.response?.data || error.message
      );
    }
  };

  // Send Chat Message
  const handleSendChat = async (e) => {
    e.preventDefault();

    if (!chatText.trim()) return;

    const token = localStorage.getItem("krikbuzz_token");

    if (!token) {
      setShowAuth(true);
      setAuthMode("login");
      return;
    }

    setChatLoading(true);
    setChatError("");

    try {
      setMessageStatus("Sending...");

      await axios.post(
        `${API_URL}/matches/demo/chat`,
        { text: chatText.trim() },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessageStatus("Sent ✓");
      setChatText("");

      await loadChatMessages();
    } catch (error) {
      setMessageStatus("Failed to send");

      setChatError(
        error.response?.data?.message ||
        "Unable to send message. Please try again."
      );
    } finally {
      setChatLoading(false);
    }
  };

  // Chat Reactions
  const handleReaction = async (chatId, emoji) => {
    const token = localStorage.getItem("krikbuzz_token");

    if (!token) {
      setShowAuth(true);
      setAuthMode("login");
      return;
    }

    try {
      await axios.post(
        `${API_URL}/matches/demo/chat/${chatId}/reactions`,
        { emoji },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      setChatError(
        error.response?.data?.message ||
        "Unable to update reaction."
      );
    }
  };

  // Sidebar Navigation
  const handleSectionNavigation = (section) => {
    setActiveSection(section);
    setMobileOpen(false);
    setNavigationRequest({ section });
  };

  useEffect(() => {
    if (!navigationRequest) return;

    const { section } = navigationRequest;

    if (section === "Fan Community") return;

    if (section === "Dashboard") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const sectionIds = {
      "Live Matches": "live-matches-section",
      Predictions: "predictions-section",
      Leaderboard: "leaderboard-section",
    };

    const target = document.getElementById(sectionIds[section]);

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [navigationRequest]);

  // Outside Click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("[data-reaction-picker]")) {
        setActiveReactionPicker(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Message Status Timer
  useEffect(() => {
    if (!messageStatus || messageStatus === "Sending...") return;

    const timer = setTimeout(() => {
      setMessageStatus("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [messageStatus]);

  // Load Chat When Fan Community Opens
  useEffect(() => {
    if (activeSection === "Fan Community") {
      loadChatMessages();
    }
  }, [activeSection, loadChatMessages]);

  // Auto Scroll Chat
  useEffect(() => {
    if (activeSection === "Fan Community") {
      chatEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [chatMessages, activeSection]);

  // Load Initial Match Data
  useEffect(() => {
    let cancelled = false;

    const loadInitialData = async () => {
      setLoading(true);

      await Promise.all([
        loadMatch(),
        loadBalls(),
        loadLeaderboard(),
      ]);

      if (!cancelled) {
        setLoading(false);
      }
    };

    loadInitialData();

    return () => {
      cancelled = true;
    };
  }, [loadMatch, loadBalls, loadLeaderboard]);

  // WebSocket Connection
  // Connect only after initial match and ball data have loaded.
  useEffect(() => {
    if (loading) return;

    let socket;
    let reconnectTimer;
    let stopped = false;
    let connecting = false;

    const connect = () => {
      if (stopped || connecting) return;

      connecting = true;

      socket = new WebSocket(
        `${WS_URL}&since=${lastSeq.current}`
      );

      socket.onopen = () => {
        connecting = false;
        setConnection("connected");
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          // Leaderboard Update
          if (data.type === "leaderboard") {
            setLeaderboard(data.leaderboard || []);
            return;
          }

          // New Ball
          if (data.type === "ball" && data.ball) {
            const { ball } = data;

            // Ignore duplicate deliveries
            if (Number(ball.seq) <= lastSeq.current) {
              return;
            }

            lastSeq.current = Number(ball.seq);

            // Update scoreboard only for the current cycle and innings
            setMatch((previous) => {
              if (!previous) return previous;

              if (
                Number(ball.cycle) !== Number(previous.currentCycle) ||
                Number(ball.innings) !== Number(previous.currentInnings)
              ) {
                return previous;
              }

              const inningsIndex = previous.currentInnings - 1;
              const currentInnings = previous.innings?.[inningsIndex];

              if (!currentInnings) return previous;

              const updatedInnings = [...previous.innings];

              updatedInnings[inningsIndex] = {
                ...currentInnings,
                runs:
                  currentInnings.runs +
                  Number(ball.totalRuns || 0),
                wickets:
                  currentInnings.wickets +
                  (ball.wicket ? 1 : 0),
                legalBalls:
                  currentInnings.legalBalls +
                  (ball.legalBall ? 1 : 0),
              };

              return {
                ...previous,
                innings: updatedInnings,
                lastBallSeq: ball.seq,
              };
            });

            // Add new deliveries to the ball feed
            setBalls((previous) => {
              if (previous.some((item) => item.seq === ball.seq)) {
                return previous;
              }

              return [...previous, ball].sort(
                (a, b) => a.seq - b.seq
              );
            });

            return;
          }

          // Match Cycle or Innings Update
          if (data.type === "match_update" && data.match) {
            setMatch(data.match);
            return;
          }

          // Commentary Update
          if (data.type === "commentary") {
            setBalls((previous) =>
              previous.map((ball) =>
                ball.seq === data.seq
                  ? {
                    ...ball,
                    commentary: data.commentary,
                  }
                  : ball
              )
            );
            return;
          }

          // Chat Update
          if (data.type === "chat" && data.chat) {
            setChatMessages((previous) => {
              const exists = previous.some(
                (message) => message._id === data.chat._id
              );

              if (exists) {
                return previous.map((message) =>
                  message._id === data.chat._id
                    ? {
                      ...message,
                      ...data.chat,
                      reactions: data.chat.reactions || [],
                    }
                    : message
                );
              }

              return [...previous, data.chat];
            });
            return;
          }

          // Online Fans
          if (data.type === "online_count") {
            setOnlineFans(data.count);
            return;
          }

          // Typing Indicator
          if (data.type === "typing" && data.user) {
            const currentUser = JSON.parse(
              localStorage.getItem("krikbuzz_user") || "null"
            );

            if (data.user.id !== currentUser?.id) {
              setTypingUser(data.user.name);

              clearTimeout(typingTimeoutRef.current);

              typingTimeoutRef.current = setTimeout(() => {
                setTypingUser("");
              }, 5000);
            }
          }
        } catch (error) {
          console.error("WebSocket message error:", error);
        }
      };

      socket.onerror = () => {
        setConnection("disconnected");
      };

      socket.onclose = () => {
        connecting = false;

        if (!stopped) {
          setConnection("reconnecting");
          reconnectTimer = setTimeout(connect, 2000);
        }
      };
    };

    connect();

    return () => {
      stopped = true;

      clearTimeout(reconnectTimer);
      clearTimeout(typingTimeoutRef.current);

      if (socket) {
        socket.close();
      }
    };
  }, [loading]);

  // UI
  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar
          activeSection={activeSection}
          setActiveSection={handleSectionNavigation}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Header */}
          <Header
            connection={connection}
            user={user}
            setUser={setUser}
            setAuthError={setAuthError}
            setShowAuth={setShowAuth}
            setMobileOpen={setMobileOpen}
          />

          {activeSection === "Fan Community" ? (
            <FanCommunity
              connection={connection}
              chatMessages={chatMessages}
              chatHistoryLoading={chatHistoryLoading}
              onlineFans={onlineFans}
              typingUser={typingUser}
              chatEndRef={chatEndRef}
              activeReactionPicker={activeReactionPicker}
              setActiveReactionPicker={setActiveReactionPicker}
              handleReaction={handleReaction}
              chatError={chatError}
              handleSendChat={handleSendChat}
              chatText={chatText}
              setChatText={setChatText}
              handleTyping={handleTyping}
              chatLoading={chatLoading}
              messageStatus={messageStatus}
            />
          ) : activeSection === "Live Matches" ? (
            <LiveMatchesPage
              match={match}
              innings={innings}
              loading={loading}
              runs={runs}
              wickets={wickets}
              overs={overs}
              runRate={runRate}
              recentBalls={recentBalls}
              getBallResult={getBallResult}
              getBallColor={getBallColor}
            />
          ) : activeSection === "Predictions" ? (
            <PredictionsPage
              match={match}
              predictionBucket={predictionBucket}
              setPredictionBucket={setPredictionBucket}
              setPredictionMessage={setPredictionMessage}
              handlePrediction={handlePrediction}
              predictionLoading={predictionLoading}
              predictionMessage={predictionMessage}
              leaderboard={leaderboard}
            />
          ) : activeSection === "Leaderboard" ? (
            <LeaderboardPage
              leaderboard={leaderboard}
            />
          ) : (
            <Dashboard
              match={match}
              innings={innings}
              loading={loading}
              runs={runs}
              wickets={wickets}
              overs={overs}
              runRate={runRate}
              recentBalls={recentBalls}
              getBallResult={getBallResult}
              getBallColor={getBallColor}
              predictionBucket={predictionBucket}
              setPredictionBucket={setPredictionBucket}
              setPredictionMessage={setPredictionMessage}
              handlePrediction={handlePrediction}
              predictionLoading={predictionLoading}
              predictionMessage={predictionMessage}
              question={question}
              setQuestion={setQuestion}
              answer={answer}
              askLoading={askLoading}
              handleAskMatch={handleAskMatch}
              chatError={chatError}
              leaderboard={leaderboard}
            />
          )}
        </main>

        {/* Authentication Modal */}
        <AuthModal
          showAuth={showAuth}
          setShowAuth={setShowAuth}
          authMode={authMode}
          setAuthMode={setAuthMode}
          authName={authName}
          setAuthName={setAuthName}
          authEmail={authEmail}
          setAuthEmail={setAuthEmail}
          authPassword={authPassword}
          setAuthPassword={setAuthPassword}
          authError={authError}
          authLoading={authLoading}
          handleAuth={handleAuth}
        />
      </div>
    </div>
  );
}

export default App;

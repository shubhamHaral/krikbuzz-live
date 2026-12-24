
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("krikbuzz_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export const getMatch = async () => {
    const response = await api.get("/matches/demo");
    return response.data;
};

export const getBalls = async (since = 0) => {
    const response = await api.get(`/matches/demo/balls?since=${since}`);
    return response.data;
};

export const getLeaderboard = async () => {
    const response = await api.get("/matches/demo/leaderboard");
    return response.data;
};

export const getChatMessages = async () => {
    const response = await api.get("/matches/demo/chat");
    return response.data;
};

export const askMatch = async (question) => {
    const response = await api.post("/matches/demo/ask", { question });
    return response.data;
};

export default api;

import axios from "axios";
import dotenv from "dotenv";
import ApiError from "../utils/ApiError.js";
dotenv.config();

const MANYCHAT_API_KEY = process.env.MANYCHAT_API_KEY;

const axiosInstance = axios.create({
  baseURL: "https://api.manychat.com",
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  if (MANYCHAT_API_KEY) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${MANYCHAT_API_KEY}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response) {
      const status = err.response.status || 500;
      const data = err.response.data;
      const message = data?.error?.message || data?.message || JSON.stringify(data) || "Unknown error from ManyChat";
      return Promise.reject(new ApiError(status, message, { details: data }));
    }

    if (err.request) {
      return Promise.reject(
        new ApiError(503, "No response from ManyChat API", {
          original: err.message,
        })
      );
    }

    return Promise.reject(new ApiError(500, err.message));
  }
);

class ManychatService {
  async getPageInfo() {
    const res = await axiosInstance.get("/fb/page/getInfo");
    return res.data;
  }

  async sendContent(subscriberId: number, messageText: string) {
    const payload = {
      subscriber_id: subscriberId,
      data: {
        version: "v2",
        content: {
          messages: [{ type: "text", text: messageText }],
        },
      },
    };

    const res = await axiosInstance.post("/fb/sending/sendContent", payload);
    return res.data;
  }
}

export const manychatService = new ManychatService();

import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8072/v1",
  timeout: 60000,
});

const TOKEN_PAYLOAD_KEY = "Authorization";

instance.interceptors.request.use(async (config) => {
  const tokens = localStorage.getItem("accessToken");
  if (tokens) {
    if (config.headers) {
      config.headers[TOKEN_PAYLOAD_KEY] = `Bearer ${tokens}`;
    }
  }
  return config;
});

export default instance;

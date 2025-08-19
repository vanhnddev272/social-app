import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8072/v1",
  timeout: 60000,
});

const TOKEN_PAYLOAD_KEY = "Authorization";

// Function to set auth token dynamically
export const setAuthToken = (token: string | null) => {
  if (token) {
    instance.defaults.headers.common[TOKEN_PAYLOAD_KEY] = `Bearer ${token}`;
  } else {
    delete instance.defaults.headers.common[TOKEN_PAYLOAD_KEY];
  }
};

instance.interceptors.request.use(async (config) => {
  // Try to get token from localStorage first (fallback)
  const tokens = localStorage.getItem("accessToken");
  if (tokens && !config.headers?.[TOKEN_PAYLOAD_KEY]) {
    if (config.headers) {
      config.headers[TOKEN_PAYLOAD_KEY] = `Bearer ${tokens}`;
    }
  }
  return config;
});

export default instance;

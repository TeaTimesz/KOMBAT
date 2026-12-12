export const API_ORIGIN =
  (process.env.REACT_APP_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export const API_BASE = `${API_ORIGIN}/api`;
export const WS_URL = `${API_ORIGIN}/ws`;

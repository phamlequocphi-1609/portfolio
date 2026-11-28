export const API_CONFIG = {
  BASE_URL:
    typeof window !== "undefined"
      ? "/api"
      : process.env.NEXT_PUBLIC_API_URL || "/api",
  TIMEOUT: process.env.NODE_ENV === "development" ? 20000 : 10000,
  HEADERS: {
    "Content-Type": "application/json",
  },
};

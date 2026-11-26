export const API_CONFIG = {
  BASE_URL:
    typeof window !== "undefined"
      ? "/api"
      : process.env.NEXT_PUBLIC_API_URL || "/api",
  TIMEOUT: 10000,
  HEADERS: {
    "Content-Type": "application/json",
  },
};

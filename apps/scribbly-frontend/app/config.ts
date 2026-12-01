// In the browser, route REST calls through Next.js's /api rewrite so the
// httpOnly auth cookie is same-origin (required for mobile browsers).
// On the server (SSR), call the backend directly.
export const BACKEND_URL =
  typeof window !== "undefined"
    ? "/api"
    : process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

export const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080";

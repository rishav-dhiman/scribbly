import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL, WS_URL } from "../config";

// One socket per component mount, cleaned up on unmount. Fetches a short-lived
// WS token over the same-origin /api proxy so mobile browsers don't need
// cross-site cookies on the WebSocket handshake.
export function useSocket() {
  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    let cancelled = false;
    let ws: WebSocket | null = null;

    axios
      .get<{ token: string }>(`${BACKEND_URL}/ws-token`, {
        withCredentials: true,
      })
      .then((res) => {
        if (cancelled) return;
        ws = new WebSocket(
          `${WS_URL}?token=${encodeURIComponent(res.data.token)}`,
        );
        ws.onopen = () => {
          if (!cancelled) setSocket(ws);
        };
      })
      .catch(() => {
        // Unauthenticated or network error; leave socket null
      });

    return () => {
      cancelled = true;
      ws?.close();
    };
  }, []);

  return socket;
}

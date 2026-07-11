import { io, Socket } from "socket.io-client";
import { useChatStore } from "../store/chatStore";

// The Socket URL is now loaded from .env via Expo's EXPO_PUBLIC_ prefix
const SOCKET_URL =
  process.env.EXPO_PUBLIC_SOCKET_URL || "https://synctalk-9xlv.onrender.com";

class SocketService {
  public socket: Socket | null = null;

  connect(token: string) {
    if (!token) return;

    if (this.socket?.connected) {
      this.socket.disconnect();
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
    });

    this.socket.on("connect", () => {
      console.log("Socket connected");
      // Join global room by default
      this.socket?.emit("join", "global_chat");
    });

    this.socket.on("new-message", (message) => {
      useChatStore.getState().addMessage(message);
    });

    this.socket.on("typing", ({ userId, username }) => {
      useChatStore.getState().setTyping(userId, username);
    });

    this.socket.on("stop-typing", ({ userId }) => {
      useChatStore.getState().removeTyping(userId);
    });

    this.socket.on("user-online", ({ userId }) => {
      useChatStore.getState().setOnline(userId, true);
    });

    this.socket.on("user-offline", ({ userId }) => {
      useChatStore.getState().setOnline(userId, false);
    });

    this.socket.on("message-status", ({ messageId, status }) => {
      useChatStore.getState().updateMessageStatus(messageId, status);
    });

    this.socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    this.socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  sendMessage(content: string, room: string = "global_chat") {
    if (this.socket?.connected) {
      // Send the object structure that backend expects: { room, message }
      this.socket.emit("send-message", { room, message: { content } });
    }
  }

  emitTyping(room: string = "global_chat") {
    if (this.socket?.connected) {
      this.socket.emit("typing", { room });
    }
  }

  emitStopTyping(room: string = "global_chat") {
    if (this.socket?.connected) {
      this.socket.emit("stop-typing", { room });
    }
  }
}

export const socketService = new SocketService();

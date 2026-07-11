import { Server as SocketIOServer } from "socket.io";
import type { Server as HTTPServer } from "http";
import jwt from "jsonwebtoken";

let io: SocketIOServer;

export const initSocket = (httpServer: HTTPServer) => {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true
    }
  });

  // optional: identify the user on the socket if they send a token
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (token) {
        (socket as any).user = jwt.verify(token, process.env.JWT_ACCESS_SECRET!);
      }
      next();
    } catch {
      next(); // still allow anonymous viewers of the public course list
    }
  });

  io.on("connection", (socket) => {
    socket.join("courses"); // everyone browsing the course catalog joins this room
  });

  return io;
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};
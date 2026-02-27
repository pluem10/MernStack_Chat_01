require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.BASE_URL, // เช่น http://localhost:5173
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// เก็บ map: userId -> socketId
const userSocketMap = {}; // { [userId]: socketId }

function getRecipientSocketId(userId) {
  return userSocketMap[userId];
}

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // client ต้อง connect แบบ: io(BASE_URL, { query: { userId } })
  const userId = socket.handshake.query?.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  // ส่งรายชื่อคนออนไลน์ให้ทุกคน
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);

    if (userId) {
      delete userSocketMap[userId];
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    }
  });
});

module.exports = {
  io,
  app,
  server,
  getRecipientSocketId,
};

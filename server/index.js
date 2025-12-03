import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import authRoutes from "./routes/authRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

// ⭐ Your MongoDB Credentials
const DB_USER = "dharshini25bev7058_db_user";
const DB_PASS = "A2Z8lQPsXd7ANib0";

// ⭐ Your DB Name
const DB_NAME = "chat";

// ⭐ Full MongoDB URI
const MONGO_URI = `mongodb+srv://${DB_USER}:${DB_PASS}@cluster0.y4wdwkr.mongodb.net/${DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`;

// ⭐ Connect MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// Socket.io Setup
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

io.on("connection", (socket) => {
  console.log("🔥 User Connected:", socket.id);

  socket.on("sendMsg", (data) => {
    console.log("Message:", data);
    socket.broadcast.emit("receiveMsg", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ User Disconnected:", socket.id);
  });
});

// Start Server
server.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});

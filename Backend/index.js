import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/auth.route.js";
import agentRouter from "./routes/agent.route.js";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import chatRouter from "./routes/chat.route.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;



app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // Replace with your frontend URL
  credentials: true,
}));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/agent", agentRouter);
app.use("/api/chat", chatRouter);

app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`);
});


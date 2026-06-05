import express from "express";
import { config } from "dotenv";
import morgan from "morgan";
import appRouter from "./routes/index.js";
import cors from "cors";
import cookieParser from "cookie-parser";

config();

const app = express();

const allowedOrigin =
  process.env.NODE_ENV === "production"
    ? "https://chat-bot-app-five.vercel.app"
    : "http://localhost:5173";
//middlewares
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
//remove in production
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.use("/api/v1", appRouter);

export default app;

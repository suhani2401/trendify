import express from "express";
import authRoutes from "@/modules/auth/auth.route";
import feedRoutes from "@/modules/feed/feed.route";
import storyRoutes from '@/modules/stories/stories.route';
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/feed", feedRoutes);
app.use('/api/feed/', storyRoutes);

export default app;

import express from "express";
import authRoutes from "@/modules/auth/auth.route";
import feedRoutes from "@/modules/feed/feed.route";
import storyRoutes from "@/modules/stories/stories.route";
import friendsRoutes from "@/modules/friends/friends.route";
import profileRoutes from "@/modules/profile/profile.route";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/feed", feedRoutes);
app.use("/api/feed", storyRoutes);
app.use("/api/friends", friendsRoutes);
app.use("/api/profile", profileRoutes);

export default app;

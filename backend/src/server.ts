import "module-alias/register";
import db from "@/models";
import http from "http";
import { logger } from "@/utils/logger";
import app from "@/app";
import "@/workers/email.worker";
import "@/workers/post.worker";
import "@/workers/story.worker";
import "@/workers/removeStory.worker";
import dotenv from "dotenv";
import { chatSocket } from "./sockets";
import { Server as SocketIoServer } from "socket.io";
dotenv.config({ quiet: true });

const PORT = process.env.PORT;

const server = http.createServer(app);

const io = new SocketIoServer(server, {
  cors: { origin: process.env.FRONTEND_URL, credentials: true },
});

chatSocket(io);

server.listen(PORT, async () => {
  try {
    await db.sequelize.authenticate();
    logger.info("Database connected Successfully");
  } catch (err) {
    logger.error(`Failed to connect: ${err}`);
  }

  logger.info(`🚀 Server running at http://localhost:${PORT}`);
});

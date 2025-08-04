import "module-alias/register";
import db from "@/models";
import { logger } from "@/utils/logger";
import app from "@/app";
import "@/workers/email.worker";
import "@/workers/post.worker";
import "@/workers/story.worker";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const PORT = process.env.PORT;

app.listen(PORT, async () => {
  try {
    await db.sequelize.authenticate();
    logger.info("Database connected Successfully");
  } catch (err) {
    logger.error(`Failed to connect: ${err}`);
  }

  logger.info(`🚀 Server running at http://localhost:${PORT}`);
});

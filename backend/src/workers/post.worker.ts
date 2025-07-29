import { Worker } from "bullmq";
import { connection } from "@/config/redis";
import { FeedService } from "@/modules/feed/feed.services";
import { logger } from "@/utils/logger";

const feedService = new FeedService();

const postWorker = new Worker(
  "post-queue",
  async (job) => {
    try {
      const { postData, file, user_id } = job.data;
      await feedService.createPost(postData, file, user_id);
    } catch (error) {
      logger.error(`Worker error: ${error}`);
      throw error;
    }
  },
  { connection }
);

postWorker.on("completed", (job) => {
  logger.info(`Post Scheduled successfully for ${job.id}`);
});

postWorker.on("failed", (job, err) => {
  logger.error(`Failed to schedule post for ${job?.id} : ${err.message}`);
});

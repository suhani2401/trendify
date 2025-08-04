import { Worker } from "bullmq";
import { connection } from "@/config/redis";
import { logger } from "@/utils/logger";
import { StoryService } from "@/modules/stories/stories.services";

const storyService = new StoryService();

const storyWorker = new Worker(
  "story-queue",
  async (job) => {
    try {
      const { files, user_id } = job.data;
      await storyService.createStory(files, user_id);
    } catch (error) {
      logger.error(`Worker error: ${error}`);
      throw error;
    }
  },
  { connection }
);

storyWorker.on("completed", (job) => {
  logger.info(`Story Scheduled successfully for ${job.id}`);
});

storyWorker.on("failed", (job, err) => {
  logger.error(`Failed to schedule story for ${job?.id} : ${err.message}`);
});

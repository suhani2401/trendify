import { Worker } from "bullmq";
import { connection } from "@/config/redis";
import { logger } from "@/utils/logger";
import { StoryRepository } from "@/modules/stories/stories.repository";

const storyRepo = new StoryRepository();

const removeStoryWorker = new Worker(
  "remove-story-queue",
  async (job) => {
    try {
      const { story_id } = job.data;
      await storyRepo.removeStory(story_id);
    } catch (error) {
      logger.error(`Worker error: ${error}`);
      throw error;
    }
  },
  { connection }
);

removeStoryWorker.on("completed", (job) => {
  logger.info(`Story Removed successfully for ${job.id}`);
});

removeStoryWorker.on("failed", (job, err) => {
  logger.error(`Failed to remove story for ${job?.id} : ${err.message}`);
});

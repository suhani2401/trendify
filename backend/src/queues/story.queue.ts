import { connection } from "@/config/redis";
import { Queue } from "bullmq";

export const storyQueue = new Queue("story-queue", { connection });

export const addScheduleStoryToQueue = async (data: {
  files: { mimetype: string; path: string }[] | null;
  user_id: string;
  story_at: string;
}) => {
  await storyQueue.add("schedule-story", data, {
    delay: new Date(data.story_at).getTime() - Date.now(),
    attempts: 3,
  });
};

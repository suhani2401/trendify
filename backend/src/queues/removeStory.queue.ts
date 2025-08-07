import { connection } from "@/config/redis";
import { Queue } from "bullmq";

export const removeStoryQueue = new Queue("remove-story-queue", { connection });

export const removeStoryToQueue = async (data: {
  expires_at: Date;
  story_id: string;
}) => {
  const delayTime = new Date(data.expires_at).getTime() - Date.now();
  if (delayTime >= 0) return;
  await removeStoryQueue.add("remove-story", data, {
    delay: delayTime,
    attempts: 3,
  });
};

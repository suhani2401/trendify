import { connection } from "@/config/redis";
import { PostData } from "@/types";
import { Queue } from "bullmq";

export const postQueue = new Queue("post-queue", { connection });

export const addSchedulePostToQueue = async (data: {
  postData: PostData;
  files: { mimetype: string; path: string }[] | null;
  user_id: string;
  post_at: string;
}) => {
  await postQueue.add("schedule-post", data, {
    delay: new Date(data.post_at).getTime() - Date.now(),
    attempts: 3,
  });
};

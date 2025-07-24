import { connection } from "@/config/redis";
import { Queue } from "bullmq";

export const emailQueue = new Queue("email-queue", { connection });

export const addEmailToQueue = async (emailData: any) => {
  await emailQueue.add("send-email", emailData);
};

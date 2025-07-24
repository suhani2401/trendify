import { Worker } from "bullmq";
import { sendMail } from "@/utils/mailService/mailer";
import { connection } from "@/config/redis";
import { logger } from "@/utils/logger";

const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    const { to, subject, templateName, templateData } = job.data;
    await sendMail(to, subject, templateName, templateData);
  },
  { connection }
);

emailWorker.on("completed", (job) => {
  logger.info(`Email sent successfully to ${job.data.to}`);
});

emailWorker.on("failed", (job, err) => {
  logger.error(`Failed to send email to ${job?.data.to}: ${err.message}`);
});

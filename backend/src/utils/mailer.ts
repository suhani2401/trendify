import nodemailer from "nodemailer";
import ejs from "ejs";
import path from "path";
import { logger } from "@/utils/logger";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

export const sendMail = async (
  to: string,
  subject: string,
  template: string,
  payload: Record<string, any>
) => {
  try {
    const templatePath = path.join(
      __dirname,
      "@/utils/templates",
      `${template}.ejs`
    );
    const htmlContent = await ejs.renderFile(templatePath, payload);

    const mailOptions = {
      from: process.env.MAIL_USER,
      to,
      subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    console.log(to);
    logger.info(`Email sent to ${to}`);
  } catch (error) {
    logger.error(`Error sending email: ${error}`);
    throw error;
  }
};

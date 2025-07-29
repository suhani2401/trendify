import path from "path";
import fs from "fs";

type LogLevel = "info" | "warn" | "error" | "debug";

// Format: YYYY-MM-DD
const getDateString = (): string => {
  return new Date().toISOString().split("T")[0];
};

const getTimestamp = (): string => {
  return new Date().toISOString(); // e.g., 2025-07-10T10:30:00.000Z
};

// Get log file path for current day
const getLogFilePath = (): string => {
  const date = getDateString();
  const logDir = path.join(process.cwd(), "src", "logs");
  if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
  return path.join(logDir, `logs_${date}.log`);
};

const formatMessage = (level: LogLevel, message: string): string => {
  return `[${getTimestamp()}] ${level.toUpperCase()}: ${message}`;
};

// Write to console and file
const logToConsole = (level: LogLevel, message: string) => {
  const formatted = formatMessage(level, message);

  // 1. Print to console with colors
  switch (level) {
    case "info":
      console.info(`\x1b[36m${formatted}\x1b[0m`); // cyan
      break;
    case "warn":
      console.warn(`\x1b[33m${formatted}\x1b[0m`); // yellow
      break;
    case "error":
      console.error(`\x1b[31m${formatted}\x1b[0m`); // red
      break;
    case "debug":
      console.debug(`\x1b[90m${formatted}\x1b[0m`); // gray
      break;
  }

  // 2. Save to file
  const logFilePath = getLogFilePath();
  fs.appendFileSync(logFilePath, formatted + "\n");
};

// Exported logger API
export const logger = {
  info: (msg: string) => logToConsole("info", msg),
  warn: (msg: string) => logToConsole("warn", msg),
  error: (msg: string) => logToConsole("error", msg),
  debug: (msg: string) => logToConsole("debug", msg),
};

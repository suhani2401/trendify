// Load config from your config file
import { Sequelize } from "sequelize-typescript";
import config from "@/config/config";
import dotenv from "dotenv";
import { Dialect } from "sequelize";
dotenv.config({ quiet: true });

// Choose environment config
const env = process.env.NODE_ENV as keyof typeof config;
const config_env = config[env];

// Create Sequelize instance
export const sequelize = new Sequelize({
  database: config_env.database,
  username: config_env.username,
  password: config_env.password,
  host: config_env.host,
  port: config_env.port,
  dialect: config_env.dialect as Dialect,
  logging: false,
});

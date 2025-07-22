import { readdirSync } from "fs";
import { join, extname, basename } from "path";
import { sequelize } from "../config/db.config";

const modelsDir = __dirname;
const db: any = {};

// Read all model files in this directory
const modelFiles = readdirSync(modelsDir).filter((file) => {
  const ext = extname(file);
  const name = basename(file, ext);
  return (
    file !== "index.ts" &&
    file !== "index.js" &&
    (ext === ".ts" || ext === ".js") &&
    !name.startsWith(".")
  );
});

const models: any[] = [];

for (const file of modelFiles) {
  const modelModule = require(join(modelsDir, file));
  const modelClass = modelModule.default || Object.values(modelModule)[0];

  if (modelClass) {
    models.push(modelClass);
  }
}

sequelize.addModels(models);
db.sequelize = sequelize;

export default db;

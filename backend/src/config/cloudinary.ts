import { v2 as cloudinary } from "cloudinary";
import path from "path";
import dotenv from "dotenv";
dotenv.config({ quiet: true, path: path.resolve(__dirname, "../.env") });

cloudinary.config({
  cloud_name: "dafro9byb",
  api_key: "791126925497146",
  api_secret: "0GGcInUd0gEpIdsewFlmXQ6GUCo",
});

export default cloudinary;

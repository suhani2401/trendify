import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "@/config/cloudinary";
import multer from "multer";
import { Request } from "express";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req: Request) => {
    const mediaType = req.file?.mimetype.startsWith("video")
      ? "video"
      : "image";
    const entityType = req.file?.fieldname || "general";

    let transformation;

    if (mediaType == "image") {
      switch (entityType) {
        case "profile":
          transformation = [
            { width: 300, height: 300, crop: "thumb", gravity: "face" },
          ];
          break;
        case "story":
          transformation = [{ width: 1080, height: 1920, crop: "fill" }];
          break;
        case "post":
          transformation = [{ width: 1080, height: 1080, crop: "fill" }];
          break;
        default:
          transformation = [{ width: 1000, height: 1000, crop: "limit" }];
      }
    }

    return {
      folder: `Trendify/${entityType}/${mediaType}`, // your folder name in cloudinary
      allowed_formats: ["jpg", "png", "jpeg", "webp", "mp4", "mov"],
      resource_type: mediaType,
      transformation,
    };
  },
});

const upload = multer({ storage });

export default upload;

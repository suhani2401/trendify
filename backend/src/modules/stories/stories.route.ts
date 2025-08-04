import { Router } from "express";
import { StoryController } from "./stories.controlller";
import { authMiddleware } from "@/middlewares/auth.middleware";
import upload from "@/utils/cloudinaryStorage";

const router = Router();
const storyController = new StoryController();

router.post('/create-story', authMiddleware, upload.array("story"), storyController.createStory);
router.get('/stories', authMiddleware, storyController.storyList);

export default router;
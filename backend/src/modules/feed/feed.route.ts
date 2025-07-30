import { Router } from "express";
import { FeedController } from "@/modules/feed/feed.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";
import upload from "@/utils/cloudinaryStorage";

const router = Router();
const feedController = new FeedController();

router.post('/create-post', upload.single("post"), authMiddleware, feedController.createPost);
router.get('/posts', authMiddleware, feedController.listPost);

export default router;
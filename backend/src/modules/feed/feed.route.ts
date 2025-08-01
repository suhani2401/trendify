import { Router } from "express";
import { FeedController } from "@/modules/feed/feed.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";
import upload from "@/utils/cloudinaryStorage";

const router = Router();
const feedController = new FeedController();

router.post('/create-post', upload.array("post"), authMiddleware, feedController.createPost);
router.get('/posts', authMiddleware, feedController.listPost);

router.post('/likes', authMiddleware, feedController.likePost);
router.delete('/remove-like', authMiddleware, feedController.removeLike);

router.post('/comments', authMiddleware, feedController.listComments);
router.post('/add-comments', authMiddleware, feedController.addComments);

export default router;
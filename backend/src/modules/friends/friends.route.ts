import { Router } from "express";
import { FriendsController } from "./friends.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();
const friendsController = new FriendsController();

router.get("/suggestions", authMiddleware, friendsController.suggestions);
router.post("/add-follower", authMiddleware, friendsController.addFollowers);
router.post('/followers', authMiddleware, friendsController.getAllFollowers);
router.post("/followings", authMiddleware, friendsController.getAllFollowing);

export default router;
import { Router } from "express";
import { FriendsController } from "./friends.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();
const friendsController = new FriendsController();

router.get("/suggestions", authMiddleware, friendsController.suggestions);
router.post("/add-follower", authMiddleware, friendsController.addFollowers);
router.get('/followers', authMiddleware, friendsController.getAllFollowers);
router.get("/followings", authMiddleware, friendsController.getAllFollowing);

export default router;
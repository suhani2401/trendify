import { Router } from "express";
import { ProfileController } from "./profile.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();
const profileController = new ProfileController();

router.get("/posts", authMiddleware, profileController.getPostsByLoggedInUser);

export default router;
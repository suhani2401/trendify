import { Router } from "express";
import { SuggestionController } from "./suggestions.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();
const suggestionController = new SuggestionController();

router.get("/suggestions", authMiddleware, suggestionController.suggestions);

export default router;
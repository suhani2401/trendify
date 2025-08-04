import { generalErrorResponse, generalResultResponse } from "@/helper";
import { logger } from "@/utils/logger";
import { Request, Response } from "express";
import { SuggestionService } from "./suggestions.services";

export class SuggestionController {
  constructor(private suggestionService = new SuggestionService()) {}

  suggestions = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const suggestions = await this.suggestionService.getSuggestions(user_id);
      res.json(generalResultResponse(200, "Suggestions Listed Successfully", suggestions));
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

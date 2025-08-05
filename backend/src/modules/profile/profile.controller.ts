import { logger } from "@/utils/logger";
import { ProfileService } from "./profile.services";
import { generalErrorResponse, generalResultResponse } from "@/helper";
import { Request, Response } from "express";

export class ProfileController {
  constructor(private profileService = new ProfileService()) {}

  getPostsByLoggedInUser = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const posts = await this.profileService.getPostsByLoggedInUser(user_id);
      res.json(generalResultResponse(200, "Posts Listed Successfully", posts));
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

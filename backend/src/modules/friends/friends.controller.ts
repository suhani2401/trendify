import { generalErrorResponse, generalResultResponse } from "@/helper";
import { logger } from "@/utils/logger";
import { Request, Response } from "express";
import { FriendsService } from "./friends.services";

export class FriendsController {
  constructor(private friendsService = new FriendsService()) {}

  suggestions = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const suggestions = await this.friendsService.getSuggestions(user_id);
      res.json(
        generalResultResponse(
          200,
          "Suggestions Listed Successfully",
          suggestions
        )
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  addFollowers = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const { following_id } = req.body;
      const follower = await this.friendsService.addFollowers(
        user_id,
        following_id
      );
      res.json(
        generalResultResponse(200, "Followers Added Successfully", follower)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  getAllFollowers = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const searchString = req.body.searchString;
      const followers = await this.friendsService.getFollowers(user_id, searchString);
      res.json(
        generalResultResponse(200, "Followers Listed Successfully", followers)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  getAllFollowing = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const searchString = req.body.searchString;
      const followings = await this.friendsService.getfollowings(user_id, searchString);
      res.json(
        generalResultResponse(200, "Followers Listed Successfully", followings)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

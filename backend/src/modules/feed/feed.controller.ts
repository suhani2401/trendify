import { logger } from "@/utils/logger";
import { FeedService } from "@/modules/feed/feed.services";
import { Request, Response } from "express";
import { generalErrorResponse, generalResultResponse } from "@/helper";
import { addSchedulePostToQueue } from "@/queues/post.queue";

export class FeedController {
  constructor(private feedService = new FeedService()) {}

  createPost = async (req: Request, res: Response) => {
    try {
      const { post_at, ...postData } = req.body;
      const file = req.file
        ? { mimetype: req.file.mimetype, path: req.file.path }
        : null;
      //post at spesific date
      if (post_at && new Date(post_at) > new Date()) {
        await addSchedulePostToQueue({
          postData,
          file,
          user_id: req.user?.data,
          post_at,
        });
        return res.json(
          generalResultResponse(200, "Post scheduled successfully", post_at)
        );
      }
      //post immediately
      const post = await this.feedService.createPost(
        postData,
        file,
        req.user?.data
      );
      res.json(generalResultResponse(200, "Post Scheduled Succesfully", post));
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  listPost = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const listOfPost = await this.feedService.listPost(user_id);
      res.json(
        generalResultResponse(200, "Post Listed Succesfully", listOfPost)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

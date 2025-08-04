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
      const files = req.files as Express.Multer.File[];

      const uploadedMedia =
        files.length !== 0
          ? files.map((file: Express.Multer.File) => ({
              mimetype: file.mimetype,
              path: file.path,
            }))
          : null;
      //post at spesific date
      if (post_at && new Date(post_at) > new Date()) {
        await addSchedulePostToQueue({
          postData,
          files: uploadedMedia,
          user_id: req.user?.data,
          post_at,
        });
        return res.json(
          generalResultResponse(200, "Post scheduled successfully", {
            post_at,
            status: "scheduled",
          })
        );
      }
      //post immediately
      const post = await this.feedService.createPost(
        postData,
        uploadedMedia,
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

  likePost = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const addlikes = await this.feedService.likePost(
        req.body.post_id,
        user_id
      );
      res.json(generalResultResponse(200, "Likes added Succesfully", addlikes));
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  removeLike = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const removedLike = await this.feedService.removeLike(
        req.body.post_id,
        user_id
      );
      res.json(
        generalResultResponse(200, "Likes Removed Succesfully", removedLike)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  addComments = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const comment = await this.feedService.addComments(req.body, user_id);
      res.json(
        generalResultResponse(200, "Comment Added Successfully", comment)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  listComments = async (req: Request, res: Response) => {
    try {
      const comments = await this.feedService.listComments(req.body.post_id);
      res.json(
        generalResultResponse(200, "Comment Listed Successfully", comments)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

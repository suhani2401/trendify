import { generalErrorResponse, generalResultResponse } from "@/helper";
import { StoryService } from "./stories.services";
import { Request, Response } from "express";
import { logger } from "@/utils/logger";
import { addScheduleStoryToQueue } from "@/queues/story.queue";

export class StoryController {
  constructor(private storyService = new StoryService()) {}

  createStory = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const { story_at } = req.body;
      const files = req.files as Express.Multer.File[];

      const uploadedMedia =
        files.length !== 0
          ? files.map((file: Express.Multer.File) => ({
              mimetype: file.mimetype,
              path: file.path,
            }))
          : null;
      //story at spesific date
      if (story_at && new Date(story_at) > new Date()) {
        await addScheduleStoryToQueue({
          files: uploadedMedia,
          user_id: req.user?.data,
          story_at,
        });
        return res.json(
          generalResultResponse(200, "Story scheduled successfully", {
            story_at,
            status: "scheduled",
          })
        );
      }
      //story created immediately
      const story = await this.storyService.createStory(uploadedMedia, user_id);
      res.json(generalResultResponse(200, "Story Created Succesfully", story));
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };

  storyList = async (req: Request, res: Response) => {
    try {
      const user_id = req.user?.data;
      const listOfStories = await this.storyService.listStory(user_id);
      res.json(
        generalResultResponse(200, "Story Listed Succesfully", listOfStories)
      );
    } catch (error) {
      logger.error(`Something Went Wrong ${error}`);
      res.json(generalErrorResponse(500, "Somehting went wrong"));
    }
  };
}

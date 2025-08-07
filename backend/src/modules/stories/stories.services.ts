import db from "@/models";
import { StoryRepository } from "./stories.repository";
import { FeedRepository } from "../feed/feed.repository";
import { removeStoryToQueue } from "@/queues/removeStory.queue";

export class StoryService {
  constructor(
    private storyRepo = new StoryRepository(),
    private feedRepo = new FeedRepository()
  ) {}

  async createStory(
    files: { mimetype: string; path: string }[] | null,
    user_id: string
  ) {
    const t = await db.sequelize.transaction();

    try {
      const target_type = "story";
      const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000);
      const storyData = { user_id: "", expires_at };

      const loggedInUser = await this.feedRepo.findUserById(user_id);
      storyData.user_id = loggedInUser.user_id;

      const story = await this.storyRepo.createStory(storyData, {
        transaction: t,
      });

      const media =
        files &&
        files.map((f) => {
          const media_type = f.mimetype.split("/")[0];
          const media_url = f.path;
          return { media_type, media_url };
        });

      const updatedMedia =
        media &&
        media.map((item) => ({
          ...item,
          target_id: story.id,
          target_type,
        }));

      if (files && updatedMedia) {
        await this.feedRepo.createMedia(updatedMedia, { transaction: t });
      }
      await t.commit();

      await removeStoryToQueue({
        expires_at: story.expires_at,
        story_id: story.id,
      });

      return await this.storyRepo.getStoryById(story.id, user_id);
    } catch (error) {
      await t.rollback();
      throw new Error(`Story Services Error: ${error}`);
    }
  }

  async listStory(user_id: string) {
    try {
      const storyListRaw = await this.storyRepo.getAllStories(user_id);
      const storyList = storyListRaw.map((story) => story.get({ plain: true }));

      const groupStoriesByUserId: any = {};
      storyList.forEach((story) => {
        const user_id = story.user_id;

        if (!groupStoriesByUserId[user_id]) {
          groupStoriesByUserId[user_id] = {
            user: { user_id, ...story.user },
            stories: [
              {
                id: story.id,
                media_url: story.story_media[0].media_url,
                media_type: story.story_media[0].media_type,
                created_at: story.created_at,
              },
            ],
          };
        } else {
          groupStoriesByUserId[user_id].stories.push({
            id: story.id,
            media_url: story.story_media[0].media_url,
            media_type: story.story_media[0].media_type,
            created_at: story.created_at,
          });
        }
      });
      return Object.values(groupStoriesByUserId);
    } catch (error) {
      throw new Error(`Story Services Error: ${error}`);
    }
  }
}

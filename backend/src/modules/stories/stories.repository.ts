import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { SuggestionRepository } from "../suggesstions/suggestions.repository";
import { Op, Transaction } from "sequelize";

export class StoryRepository {
  private Story: BaseRepository<typeof db.sequelize.models.Story>;

  constructor(private suggestionRepo = new SuggestionRepository()) {
    this.Story = new BaseRepository(db.sequelize.models.Story);
  }

  async createStory(
    stories: { user_id: string; expires_at: Date },
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Story> {
    try {
      return await this.Story.createData(stories, options);
    } catch (error) {
      throw new Error(`Failed to create story`);
    }
  }

  async getStoryById(
    story_id: string,
    user_id: string
  ): Promise<typeof db.sequelize.models.Story | null> {
    try {
      const followingIds = this.suggestionRepo.getAllFollowings(user_id);

      return await this.Story.findByIdFromData(story_id, {
        where: { user_id: { [Op.or]: [user_id, { [Op.in]: followingIds }] } },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
          {
            model: db.sequelize.models.User,
            attributes: ["username"],
            include: [
              { model: db.sequelize.models.Media, attributes: ["media_url"] },
            ],
          },
        ],
      });
    } catch (error) {
      throw new Error("Field to find story by id");
    }
  }

  async getAllStories(
    user_id: string
  ): Promise<(typeof db.sequelize.models.Story)[]> {
    try {
      const followingIds = this.suggestionRepo.getAllFollowings(user_id);

     return await this.Story.findAllData({
        where: {
          user_id: { [Op.or]: [user_id, { [Op.in]: followingIds }] },
          expires_at: { [Op.gt]: new Date() },
        },
        include: [
          {
            model: db.sequelize.models.Media,
            attributes: ["media_url", "media_type"],
          },
          {
            model: db.sequelize.models.User,
            attributes: ["username"],
            include: [
              { model: db.sequelize.models.Media, attributes: ["media_url"] },
            ],
          },
        ],
        order: [["created_at", "DESC"]],
      });
    } catch (error) {
      console.log(error);
      throw new Error("Post failed to list");
    }
  }
}
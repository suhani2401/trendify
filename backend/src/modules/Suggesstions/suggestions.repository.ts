import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { Op } from "sequelize";

export class SuggestionRepository {
  private Follower: BaseRepository<typeof db.sequelize.models.Follower>;
  private User: BaseRepository<typeof db.sequelize.models.User>;

  constructor() {
    this.Follower = new BaseRepository(db.sequelize.models.Follower);
    this.User = new BaseRepository(db.sequelize.models.User);
  }

  async getAllFollowings(
    user_id: string
  ): Promise<(typeof db.sequelize.models.Follower)[]> {
    try {
      const following = await this.Follower.findAllData({
        where: { follower_id: user_id },
        include: [
          {
            model: db.sequelize.models.Media,
            attributes: ["media_url"],
            required: false,
          },
        ],
      });
      return following.map((f) => f.following_id);
    } catch (error) {
      console.log(error);
      throw new Error("Failed to get Followings list");
    }
  }

  async getFollowers(user_id: string) {
    try {
     return await this.Follower.findAllData({
        where: { following_id: user_id },
        include: [
          {
            model: db.sequelize.models.Media,
            attributes: ["media_url"],
            required: false,
          },
        ],
      });
    } catch (error) {
      throw new Error("Failed to get Followers list");
    }
  }

  async getSuggestions(
    user_id: string
  ): Promise<(typeof db.sequelize.models.User)[]> {
    try {
      const follower_ids = await this.getAllFollowings(user_id);
      follower_ids.push(user_id);
      return await this.User.findAllData({
        where: { user_id: { [Op.notIn]: follower_ids } },
        attributes: ["user_id", "username", "fname", "lname"],
        include: [
          {
            model: db.sequelize.models.Media,
            attributes: ["media_url"],
            required: false,
          },
        ],
      });
    } catch (error) {
      throw new Error("Failed to get Suggestions list");
    }
  }
}

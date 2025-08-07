import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { Op } from "sequelize";

export class FriendsRepository {
  private Follower: BaseRepository<typeof db.sequelize.models.Follower>;
  private User: BaseRepository<typeof db.sequelize.models.User>;

  constructor() {
    this.Follower = new BaseRepository(db.sequelize.models.Follower);
    this.User = new BaseRepository(db.sequelize.models.User);
  }

  async addFollowers(
    follower_id: string,
    following_id: string
  ): Promise<string[]> {
    try {
      return await this.Follower.createData({ follower_id, following_id });
    } catch (error) {
      console.error("Follower insert failed:", error);
      throw new Error("Failed to add followers");
    }
  }

  async getFollowers(
    user_id: string, searchString?: string
  ): Promise<(typeof db.sequelize.models.Follower)[]> {
    try {
      return await this.Follower.findAllData({
        where: { following_id: user_id },
        include: [
          {
            model: db.sequelize.models.User,
            where: {username: {[Op.like]: `%${searchString}%`}},
            attributes: ["username"],
            as: "follower",
            include: [
              {
                model: db.sequelize.models.Media,
                attributes: ["media_url"],
                required: false,
              },
            ],
          },
        ],
      });
    } catch (error) {
      throw new Error("Failed to get Followers list");
    }
  }

  async getAllFollowings(
    user_id: string, searchString?: string
  ): Promise<(typeof db.sequelize.models.Follower)[]> {
    try {
      return await this.Follower.findAllData({
        where: { follower_id: user_id },
        include: [
          {
            model: db.sequelize.models.User,
            where: { username: { [Op.like]: `%${searchString}%` } },
            attributes: ["username"],
            as: "following",
            include: [
              {
                model: db.sequelize.models.Media,
                attributes: ["media_url"],
                required: false,
              },
            ],
          },
        ],
      });
    } catch (error) {
      console.error(error);
      throw new Error("Failed to get Followings list");
    }
  }

  async getFollowingsIds(user_id: string): Promise<string[]> {
    try {
      const following = await this.getAllFollowings(user_id);
      return following.map((f) => f.following_id);
    } catch (error) {
      console.error(error);
      throw new Error("Failed to get Followings list");
    }
  }

  async getSuggestions(
    user_id: string
  ): Promise<(typeof db.sequelize.models.User)[]> {
    try {
      const follower_ids = [...(await this.getFollowingsIds(user_id)), user_id];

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

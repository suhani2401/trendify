import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { Op } from "sequelize";
import { Transaction } from "sequelize";

export class FeedRepository {
  private User: BaseRepository<typeof db.sequelize.models.User>;
  private Post: BaseRepository<typeof db.sequelize.models.Post>;
  private Media: BaseRepository<typeof db.sequelize.models.Media>;
  private Follower: BaseRepository<typeof db.sequelize.models.Follower>;
  constructor() {
    this.User = new BaseRepository(db.sequelize.models.User);
    this.Post = new BaseRepository(db.sequelize.models.Post);
    this.Media = new BaseRepository(db.sequelize.models.Media);
    this.Follower = new BaseRepository(db.sequelize.models.Follower);
  }
  async findUserById(
    user_id: string
  ): Promise<typeof db.sequelize.models.User | null> {
    try {
      return await this.User.findByIdFromData(user_id);
    } catch (error) {
      console.log(error);
      throw new Error("User not found");
    }
  }

  async createPost(
    postData: Partial<typeof db.sequelize.models.Post>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Post | null> {
    try {
      return await this.Post.createData(postData, options);
    } catch (error) {
      throw new Error("Post can't create");
    }
  }

  async createMedia(
    media: Partial<typeof db.sequelize.models.Media>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Media | null> {
    try {
      return await this.Media.createData(media, options);
    } catch (error) {
      throw new Error("Media can't create");
    }
  }

  async getAllPosts(user_id: string) {
    try {
      const following = await this.Follower.findAllData({
        where: { follower_id: user_id },
        attributes: ["following_id"],
      });
      const followingIds = following.map((f) => f.following_id);
      console.log(followingIds);
      return await this.Post.findAllData({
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
        order: [["created_at", "DESC"]],
      });
    } catch (error) {
      console.log(error);
      throw new Error("Post failed to list");
    }
  }
}

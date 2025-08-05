import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { FriendsRepository } from "../friends/friends.repository";
import { col, fn } from "sequelize";

export class ProfileRepository {
  private Post: BaseRepository<typeof db.sequelize.models.Post>;

  constructor(private friendsRepo = new FriendsRepository()) {
    this.Post = new BaseRepository(db.sequelize.models.Post);
  }

  async getPostsByLoggedInUser(
    user_id: string
  ): Promise<typeof db.sequelize.models.Post | null> {
    try {
      const postList = await this.Post.findAllData({
        where: { user_id },
        attributes: {
          include: [
            [fn("COUNT", col("likes.id")), "like_count"],
            [fn("COUNT", col("comments.id")), "comment_count"],
          ],
        },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
          {
            model: db.sequelize.models.Like,
            where: { user_id },
            required: false,
          },
          {
            model: db.sequelize.models.Comment,
            required: false,
            include: [
              {
                model: db.sequelize.models.Comment,
                required: false,
                as: "child_comments",
              },
            ],
          },
        ],
        group: ["Post.id", "post_media.id", "likes.id", "comments.id", "comments->child_comments.id"],
        order: [["created_at", "DESC"]],
      });

      return postList.map((p) => ({
        ...p.toJSON(),
        is_liked_byUser: p.likes && p.likes.length > 0,
      }));
    } catch (error) {
      console.log(error);
      throw new Error("Field to find post by loggedInUser");
    }
  }
}

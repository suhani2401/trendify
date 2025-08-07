import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { FriendsRepository } from "../friends/friends.repository";
import { literal } from "sequelize";

export class ProfileRepository {
  private Post: BaseRepository<typeof db.sequelize.models.Post>;

  constructor(private friendsRepo = new FriendsRepository()) {
    this.Post = new BaseRepository(db.sequelize.models.Post);
  }

  async ProfileDetails(
    user_id: string
  ): Promise<typeof db.sequelize.models.Post | null> {
    try {
      const followers = await this.friendsRepo.getFollowers(user_id);
      const followings = await this.friendsRepo.getAllFollowings(user_id);

      const postList = await this.Post.findAllData({
        where: { user_id },
        attributes: {
          include: [
            [
              literal(`(
              SELECT COUNT(DISTINCT "likes"."id")
              FROM "likes"
              WHERE "likes"."likeable_id" = "Post"."id"
            )`),
              "like_count",
            ],
            [
              literal(`(
                SELECT COUNT(DISTINCT "comments"."id")
                FROM "comments"
                WHERE "comments"."post_id" = "Post"."id"
              )`),
              "comment_count",
            ],
          ],
        },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
          {
            model: db.sequelize.models.Like,
            include: [
              {
                model: db.sequelize.models.User,
                attributes: ["username"],
                include: [
                  {
                    model: db.sequelize.models.Media,
                    attributes: ["media_url"],
                  },
                ],
              },
            ],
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
        group: [
          "Post.id",
          "post_media.id",
          "likes.id",
          "likes->user.user_id",
          "likes->user->profile.id",
          "comments.id",
          "comments->child_comments.id",
        ],
        order: [["created_at", "DESC"]],
      });

      const posts = postList.map((p) => ({
        ...p.toJSON(),
        is_liked_byUser: p.likes.some(
          (like: any) => like.user_id === user_id
        ),
      }));

      return {
        posts,
        followers_count: followers.length,
        followings_count: followings.length,
      };
    } catch (error) {
      throw new Error("Field to find post by loggedInUser");
    }
  }
}

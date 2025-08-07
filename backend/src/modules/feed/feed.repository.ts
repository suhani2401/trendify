import db from "@/models";
import { CommentData, LikeData } from "@/types";
import { BaseRepository } from "@/utils/base.repository";
import { Op } from "sequelize";
import { Transaction } from "sequelize";
import { FriendsRepository } from "../friends/friends.repository";

export class FeedRepository {
  private User: BaseRepository<typeof db.sequelize.models.User>;
  private Post: BaseRepository<typeof db.sequelize.models.Post>;
  private Media: BaseRepository<typeof db.sequelize.models.Media>;
  private Like: BaseRepository<typeof db.sequelize.models.Like>;
  private Comment: BaseRepository<typeof db.sequelize.models.Comment>;

  constructor(private friendsRepo = new FriendsRepository()) {
    this.User = new BaseRepository(db.sequelize.models.User);
    this.Post = new BaseRepository(db.sequelize.models.Post);
    this.Media = new BaseRepository(db.sequelize.models.Media);
    this.Like = new BaseRepository(db.sequelize.models.Like);
    this.Comment = new BaseRepository(db.sequelize.models.Comment);
  }

  async findUserById(
    user_id: string
  ): Promise<typeof db.sequelize.models.User | null> {
    try {
      return await this.User.findByIdFromData(user_id, {
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
        ],
      });
    } catch (error) {
      console.error(error);
      throw new Error("User not found");
    }
  }

  async getPostById(
    post_id: string,
    user_id: string
  ): Promise<typeof db.sequelize.models.Post | null> {
    try {
      const followingIds = await this.friendsRepo.getFollowingsIds(user_id);

      return await this.Post.findByIdFromData(post_id, {
        where: { user_id: { [Op.or]: [user_id, { [Op.in]: followingIds }] } },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
          {
            model: db.sequelize.models.Like,
            where: { user_id },
            required: false,
          },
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
      throw new Error("Field to find post by id");
    }
  }

  async createPost(
    postData: Partial<typeof db.sequelize.models.Post>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Post | null> {
    try {
      return await this.Post.createData(postData, options);
    } catch (error) {
      throw new Error("Failed to create post");
    }
  }

  async createMedia(
    media: Partial<typeof db.sequelize.models.Media>[],
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Media | null> {
    try {
      return await this.Media.bulkDataCreate(media, options);
    } catch (error) {
      throw new Error("Failed to create media");
    }
  }

  async getAllPosts(
    user_id: string
  ): Promise<(typeof db.sequelize.models.Post)[]> {
    try {
      const followingIds = await this.friendsRepo.getFollowingsIds(user_id);

      const postList = await this.Post.findAllData({
        where: { user_id: { [Op.or]: [user_id, { [Op.in]: followingIds }] } },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
          {
            model: db.sequelize.models.Like,
            where: { user_id },
            required: false,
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

      return postList.map((p) => ({
        ...p.toJSON(),
        is_liked_byUser: p.likes && p.likes.length > 0,
      }));
    } catch (error) {
      console.error(error);
      throw new Error("Post failed to list");
    }
  }

  async likePost(
    likeData: LikeData,
    user_id: string
  ): Promise<typeof db.sequelize.models.Like> {
    try {
      const listLikes = await this.Like.findOneFromData({
        where: {
          [Op.and]: {
            likeable_id: likeData.likeable_id,
            user_id,
            deleted_at: { [Op.ne]: null },
          },
        },
        paranoid: false,
      });
      if (!listLikes) {
        return await this.Like.createData({ user_id, ...likeData });
      } else {
        return await this.Like.restoreData({
          [Op.and]: {
            likeable_id: likeData.likeable_id,
            user_id,
            deleted_at: { [Op.ne]: null },
          },
        });
      }
    } catch (error) {
      throw new Error("Likes failed to add");
    }
  }

  async removeLike(likeable_id: string, user_id: string) {
    try {
      return await this.Like.deleteData({ [Op.and]: { likeable_id, user_id } });
    } catch (error) {
      throw new Error("Likes failed to remove");
    }
  }

  async addComments(
    commentData: CommentData,
    user_id: string
  ): Promise<typeof db.sequelize.models.Comment> {
    try {
      return this.Comment.createData({ ...commentData, user_id });
    } catch (error) {
      throw new Error("Failed to add comments");
    }
  }

  async getCommentbyId(comment_id: string) {
    try {
      return this.Comment.findByIdFromData(comment_id, {
        include: [
          {
            model: db.sequelize.models.Comment,
            as: "child_comments",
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
          },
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
      throw new Error("Failed to get comment");
    }
  }

  async listComments(
    post_id: string
  ): Promise<(typeof db.sequelize.models.Comment)[]> {
    try {
      return this.Comment.findAllData({
        where: { post_id },
        include: [
          {
            model: db.sequelize.models.Comment,
            as: "child_comments",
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
      throw new Error("Failed to List comments");
    }
  }
}

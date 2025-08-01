import db from "@/models";
import { FeedRepository } from "./feed.repository";
import { CommentData, LikeData, postData } from "@/types";

export class FeedService {
  constructor(private feedRepo = new FeedRepository()) {}

  async createPost(
    postData: postData,
    files: { mimetype: string; path: string }[] | null,
    user_id: string
  ) {
    const t = await db.sequelize.transaction();

    try {
      const target_type = "post";
      console.log("servixe create");

      const loggedInUser = await this.feedRepo.findUserById(user_id);
      postData.user_id = loggedInUser.user_id;

      const post = await this.feedRepo.createPost(postData, { transaction: t });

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
          target_id: post.id,
          target_type,
        }));
      console.log(updatedMedia);

      if (files && updatedMedia) {
        await this.feedRepo.createMedia(updatedMedia, { transaction: t });
      }
      await t.commit();
      return await this.feedRepo.getPostById(post.id, user_id);
    } catch (error) {
      await t.rollback();
      throw new Error(`Feed Services Error: ${error}`);
    }
  }

  async listPost(user_id: string) {
    try {
      return await this.feedRepo.getAllPosts(user_id);
    } catch (error) {
      throw new Error(`Feed Services Error: ${error}`);
    }
  }

  async likePost(likeable_id: string, user_id: string) {
    try {
      const likeable_type = "post";
      return await this.feedRepo.likePost(
        { likeable_id, likeable_type },
        user_id
      );
    } catch (error) {
      throw new Error(`Like Service Error: ${error}`);
    }
  }

  async removeLike(likeable_id: string, user_id: string) {
    try {
      return await this.feedRepo.removeLike(likeable_id, user_id);
    } catch (error) {
      throw new Error(`Like Service Error: ${error}`);
    }
  }

  async addComments(commentData: CommentData, user_id: string) {
    try {
      const comment = await this.feedRepo.addComments(commentData, user_id);
      return await this.feedRepo.getCommentbyId(comment.id);
    } catch (error) {
      throw new Error(`Comment Service Error: ${error}`);
    }
  }

  async listComments(post_id: string) {
    try {
      return await this.feedRepo.listComments(post_id,)
    } catch (error) {
      throw new Error(`Comment Service Error: ${error}`);
    }
  }
}

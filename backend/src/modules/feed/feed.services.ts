import db from "@/models";
import { FeedRepository } from "./feed.repository";
import { postData } from "@/types";

export class FeedService {
  constructor(private feedRepo = new FeedRepository()) {}

  async createPost(
    postData: postData,
    file: { mimetype: string; path: string } | null,
    user_id: string
  ) {
    const t = await db.sequelize.transaction();

    try {
      const target_type = "post";
      const media_type = file ? file.mimetype.split("/")[0] : null;

      const loggedInUser = await this.feedRepo.findUserById(user_id);
      postData.user_id = loggedInUser.user_id;

      const post = await this.feedRepo.createPost(postData, { transaction: t });

      if (file) {
        await this.feedRepo.createMedia(
          { target_id: post.id, target_type, media_url: file.path, media_type },
          { transaction: t }
        );
      }
      await t.commit();
      return post;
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
}

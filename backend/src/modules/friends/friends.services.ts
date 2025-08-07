import { FriendsRepository } from "./friends.repository";

export class FriendsService {
  constructor(private friendsRepo = new FriendsRepository()) {}

  async getSuggestions(user_id: string) {
    try {
      return await this.friendsRepo.getSuggestions(user_id);
    } catch (error) {
      throw new Error(`Friends Services Error: ${error}`);
    }
  }

  async addFollowers(follower_id: string, following_id: string) {
    try {
      return await this.friendsRepo.addFollowers(follower_id, following_id);
    } catch (error) {
      throw new Error(`Friends Services Error: ${error}`);
    }
  }

  async getFollowers(user_id: string, searchString?: string) {
    try {
      return await this.friendsRepo.getFollowers(user_id, searchString);
    } catch (error) {
      throw new Error(`Friends Services Error: ${error}`);
    }
  }

  async getfollowings(user_id: string, searchString?: string) {
    try {
      return await this.friendsRepo.getAllFollowings(user_id, searchString);
    } catch (error) {
      throw new Error(`Friends Services Error: ${error}`);
    }
  }
}

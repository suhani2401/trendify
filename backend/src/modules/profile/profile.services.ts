import { ProfileRepository } from "./profile.repository";

export class ProfileService{
  constructor(private profileRepo = new ProfileRepository()) { }
  
  async getPostsByLoggedInUser(user_id: string) {
    try {
      return await this.profileRepo.getPostsByLoggedInUser(user_id);
    } catch (error) {
      throw new Error(`Profile Service Error: ${error}`);
    }
  }
}
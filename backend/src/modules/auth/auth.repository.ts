import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";

export class AuthRepository extends BaseRepository<
  typeof db.sequelize.models.User
> {
  // This class will contain methods related to authentication
  // such as user login, registration, and token generation.
  private User;
  constructor() {
    super(db.sequelize.models.User);
    this.User = db.sequelize.models.User;
  }

  async userFindByUsername(username: string): Promise<typeof this.User | null> {
    try {
      return this.findOne({ username });
    } catch (error) {
      throw new Error("User not found");
    }
  }

  async updateUser(
    user: Partial<typeof this.User>
  ): Promise<typeof this.User | null> {
    try {
      return this.update({ username: user.username }, { user });
    } catch (error) {
      throw new Error("Failed to add user timezone");
    }
  }

  async register(
    userData: Partial<typeof this.User>
  ): Promise<typeof this.User | null> {
    try {
      return this.create(userData);
    } catch (error) {
      throw new Error("Registration failed");
    }
  }
}

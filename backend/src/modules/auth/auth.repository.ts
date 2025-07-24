import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { Transaction } from "sequelize";

export class AuthRepository extends BaseRepository<
  typeof db.sequelize.models.User | typeof db.sequelize.models.UserSettings
> {
  // This class will contain methods related to authentication
  // such as user login, registration, and token generation.
  private User;
  private UserSettings;
  constructor() {
    super(db.sequelize.models.User);
    this.User = db.sequelize.models.User;
    this.UserSettings = db.sequelize.models.UserSettings;
  }

  async userFindByUsername(username: string): Promise<typeof this.User | null> {
    try {
      return this.User.findOne({ where: { username } });
    } catch (error) {
      throw new Error("User not found");
    }
  }

  async updateUser(
    user: Partial<typeof this.User>
  ): Promise<typeof this.User | null> {
    try {
      return this.User.update(
        { username: user.username },
        { timezone: user.timezone }
      );
    } catch (error) {
      throw new Error("Failed to add user timezone");
    }
  }

  async register(
    userData: Partial<typeof this.User>,
    options?: { transaction?: Transaction }
  ): Promise<typeof this.User | null> {
    try {
      return this.User.create(userData, options);
    } catch (error) {
      throw new Error("Registration failed");
    }
  }

  async updateUserSettings(
    settings: Partial<typeof this.UserSettings>,
    options?: { transaction?: Transaction }
  ): Promise<typeof this.UserSettings | null> {
    try {
      return this.UserSettings.create(settings, options);
    } catch (error) {
      throw new Error("Failed to update user settings");
    }
  }
}

import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { Transaction } from "sequelize";

export class AuthRepository {
  // This class will contain methods related to authentication
  // such as user login, registration, and token generation.
  private User: BaseRepository<typeof db.sequelize.models.User>;
  private Role: BaseRepository<typeof db.sequelize.models.Role>;
  private UserSetting: BaseRepository<typeof db.sequelize.models.UserSetting>;
  private Media: BaseRepository<typeof db.sequelize.models.Media>;
  constructor() {
    this.User = new BaseRepository(db.sequelize.models.User);
    this.Role = new BaseRepository(db.sequelize.models.Role);
    this.UserSetting = new BaseRepository(db.sequelize.models.UserSetting);
    this.Media = new BaseRepository(db.sequelize.models.Media);
  }

  async findRoleID(
    role: string
  ): Promise<typeof db.sequelize.models.Role | null> {
    try {
      return await this.Role.findOneFromData({ where: { role } });
    } catch (error) {
      throw new Error("Role not found");
    }
  }

  async userFindByUsername(
    username: string
  ): Promise<typeof db.sequelize.models.User | null> {
    try {
      return await this.User.findOneFromData({
        where: { username },
        include: [
          { model: db.sequelize.models.Media, attributes: ["media_url"] },
        ],
      });
    } catch (error) {
      throw new Error("User not found");
    }
  }

  async updateUser(
    user: Partial<typeof db.sequelize.models.User>
  ): Promise<typeof db.sequelize.models.User | null> {
    try {
      return await this.User.updateData(
        { timezone: user.timezone },
        { where: { username: user.username } }
      );
    } catch (error) {
      console.error(error);
      throw new Error("Failed to add user timezone");
    }
  }

  async register(
    userData: Partial<typeof db.sequelize.models.User>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.User | null> {
    try {
      return await this.User.createData(userData, options);
    } catch (error: any) {
      if (error.errors[0].message === "email must be unique") throw new Error(error.errors[0].message);
      throw new Error("Registration failed");
    }
  }

  async addProfile(
    profileData: Partial<typeof db.sequelize.models.Media>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.Media | null> {
    try {
      return await this.Media.createData(profileData, options);
    } catch (error) {
      throw new Error("Failed to add user profile");
    }
  }

  async updateUserSettings(
    settings: Partial<typeof db.sequelize.models.UserSetting>,
    options?: { transaction?: Transaction }
  ): Promise<typeof db.sequelize.models.UserSetting | null> {
    try {
      return await this.UserSetting.createData(settings, options);
    } catch (error) {
      throw new Error("Failed to update user settings");
    }
  }
}

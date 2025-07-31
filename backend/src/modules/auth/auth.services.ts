import { generateJwtToken } from "@/helper";
import db from "@/models";
import { AuthRepository } from "@/modules/auth/auth.repository";
import { addEmailToQueue } from "@/queues/email.queue";
import { UserData } from "@/types";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

export class AuthServices {
  // This class will contain business logic related to authentication
  // such as validating user credentials, handling sessions, etc.
  constructor(private authRepository: AuthRepository = new AuthRepository()) {}

  async validateUser(username: string, password: string, timezone: string) {
    try {
      const user = await this.authRepository.userFindByUsername(username);
      if (user) {
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (isPasswordValid) {
          const token = generateJwtToken(user.user_id);
          user.timezone = timezone;
          await this.authRepository.updateUser(user);
          return {
            user: await this.authRepository.userFindByUsername(username),
            token,
          };
        }
        throw new Error("Invalid credentials");
      } else throw new Error("User not found");
    } catch (error) {
      throw new Error(`Auth Service Error: ${error}`);
    }
  }

  async register(userData: UserData) {
    const t = await db.sequelize.transaction();

    try {
      const existingUser = await this.authRepository.userFindByUsername(
        userData.username
      );

      if (existingUser) {
        throw new Error("Username already exists");
      }
      if (userData.password !== userData.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const role_id = await this.authRepository.findRoleID("user");

      const { confirmPassword, settings, ...userWithoutConfirmPassword } =
        userData;

      const registeredUser = await this.authRepository.register(
        {
          ...userWithoutConfirmPassword,
          role_id: role_id.id,
        },
        { transaction: t }
      );

      await this.authRepository.addProfile(
        {
          target_id: registeredUser.user_id,
          target_type: "user-profile",
          media_url:
            "https://res.cloudinary.com/dafro9byb/image/upload/v1753800126/default_aclgor.jpg",
          media_type: "image",
        },
        { transaction: t }
      );

      await this.authRepository.updateUserSettings(
        {
          user_id: registeredUser.user_id,
          private_account: settings?.private_account || false,
          theme: settings?.theme || "light",
        },
        { transaction: t }
      );
      await t.commit();

      await addEmailToQueue({
        to: registeredUser.email,
        subject: "Welcome to Trendify 🚀",
        templateName: "welcome",
        templateData: {
          username: registeredUser.username,
          loginUrl: `${process.env.FRONTEND_URL}login`,
        },
      });
      return registeredUser;
    } catch (error) {
      await t.rollback();
      throw new Error(`Auth Service Error: ${error}`);
    }
  }
}

import { generateJwtToken } from "@/helper";
import db from "@/models";
import { AuthRepository } from "@/modules/auth/auth.repository";
import { addEmailToQueue } from "@/queues/email.queue";
import bcrypt from "bcrypt";

interface registerUserData {
  username: string;
  fname: string;
  lname: string;
  email: string;
  phone_no: string;
  password: string;
  confirmPassword: string;
  role_id: string;
  settings?: { theme: string; private_account: boolean };
}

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
          const token = generateJwtToken({user_id: user.user_id, username: user.username, email: user.email, role_id: user.role_id});
          user.timezone = timezone;
          return { user: await this.authRepository.updateUser(user), token };
        }
        throw new Error("Invalid credentials");
      } else throw new Error("User not found");
    } catch (error) {
      throw new Error(`Error From Services: ${error}`);
    }
  }

  async register(userData: registerUserData) {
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

      const { confirmPassword, settings, ...userWithoutConfirmPassword } =
        userData;
      const registeredUser = await this.authRepository.register(
        userWithoutConfirmPassword,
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
      throw new Error(`Error From Services: ${error}`);
    }
  }
}

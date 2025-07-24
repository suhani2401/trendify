import { generateJwtToken } from "@/helper";
import { AuthRepository } from "@/modules/auth/auth.repository";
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
}

export class AuthServices {
  // This class will contain business logic related to authentication
  // such as validating user credentials, handling sessions, etc.
  constructor(private authRepository: AuthRepository = new AuthRepository()) {}

  async validateUser(username: string, password: string, timezone: string) {
    const user = await this.authRepository.userFindByUsername(username);

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (isPasswordValid) {
        const token = generateJwtToken(user);
        user.timezone = timezone;
        return { user: await this.authRepository.updateUser(user), token };
      }
      throw new Error("Invalid credentials");
    } else throw new Error("User not found");
  }

  async register(userData: registerUserData) {
    const existingUser = await this.authRepository.userFindByUsername(
      userData.username
    );

    if (existingUser) {
      throw new Error("Username already exists");
    }
    if (userData.password !== userData.confirmPassword) {
      throw new Error("Passwords do not match");
    }

    const { confirmPassword, ...userWithoutConfirmPassword } = userData;
    return await this.authRepository.register(userWithoutConfirmPassword);
  }
}

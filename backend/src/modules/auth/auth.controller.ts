import { generalErrorResponse, generalResultResponse } from "@/helper";
import { logger } from "@/utils/logger";
import { AuthServices } from "@/modules/auth/auth.services";
import { Request, Response } from "express";

export class AuthController {
  // This class will handle HTTP requests related to authentication
  // such as login, registration, and session management.
  constructor(private authServices: AuthServices = new AuthServices()) {}

  login = async (req: Request, res: Response) => {
    const { username, password, timezone } = req.body;
    console.log(username);
    try {
      const user = await this.authServices.validateUser(
        username,
        password,
        timezone
      );

      res.cookie("token", user.token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });

      res.json(generalResultResponse(200, "Login successful", user));
    } catch (error: any) {
      if (error.message.includes("User not found")) {
        logger.error(`User not found ${error}`);
        res.json(generalErrorResponse(404, "User not found"));
      } else if (error.message.includes("Invalid credentials")) {
        logger.error(`Invalid credentials ${error}`);
        res.json(generalErrorResponse(401, "Invalid credentials"));
      } else {
        logger.error(`Something went wrong ${error}`);
        res.json(generalErrorResponse(500, "Something went wrong"));
      }
    }
  };

  register = async (req: Request, res: Response) => {
    const userData = req.body;
    try {
      const newUser = await this.authServices.register(userData);

      res.json(
        generalResultResponse(201, "User registered successfully", newUser)
      );
    } catch (error: any) {
      logger.error(`Registration failed ${error}`);
      if (error.message.includes("Username already exists")) {
        logger.error(`Username already exists ${error}`);
        res.json(generalErrorResponse(406, "Username already exists"));
      } else if (error.message.includes("email must be unique")) {
        logger.error(`Email already exists ${error}`);
        res.json(generalErrorResponse(409, "Email already exists"));
      } else if (error.message.includes("Passwords do not match")) {
        logger.error(`Passwords do not match ${error}`);
        res.json(generalErrorResponse(400, "Passwords do not match"));
      } else {
        logger.error(`Registration failed ${error}`);
        res.json(generalErrorResponse(500, "Registration failed"));
      }
    }
  };
}

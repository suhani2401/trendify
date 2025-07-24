import { loginValidationSchema, signupValidationSchema } from "@/validations/validationSchema";
import { Request, Response, NextFunction } from "express";

export const validateLoginData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = loginValidationSchema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ message: error.details.map((detail) => detail.message) });
  }
  next();
};

export const validateSignupData = async (
  req: Request,
  res: Response,
  next: NextFunction          
) => {      
  const { error } = signupValidationSchema .validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ message: error.details.map((detail) => detail.message) });
  }
  next();
}   

import Joi from "joi";

export const signupValidationSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required(),
  fname: Joi.string().trim().max(50).required(),
  lname: Joi.string().trim().max(50).required(),
  phone_no: Joi.string().trim()
    .pattern(/^[6-9]\d{9}$/)
    .required(),
  email: Joi.string().trim()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required(),
  password: Joi.string().trim().min(8).required(),
  confirmPassword: Joi.string().trim().valid(Joi.ref("password")).required(),
  role_id: Joi.string().trim().required(),
});

export const loginValidationSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required(),
  password: Joi.string().trim().min(8).required()
});     

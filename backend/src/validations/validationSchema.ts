import Joi from "joi";

export const signupValidationSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required().messages({
    "string.empty": "*Username is required",
    "string.min": "*Username must be at least 3 characters",
    "string.max": "*Username must be less than 30 characters",
  }),
  email: Joi.string()
    .trim()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required()
    .messages({
      "string.pattern.base": "*Invalid email",
      "string.empty": "*Email is required",
    }),
  phone_no: Joi.string()
    .trim()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "string.pattern.base": "*Invalid phone number",
      "string.empty": "*Phone number is required",
    }),
  password: Joi.string()
    .trim()
    .min(6)
    .pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).*$/)
    .required()
    .messages({
      "string.pattern.base":
        "*Password must contain atleast 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character; example: John@123",
    }),
  confirmPassword: Joi.string()
    .trim()
    .valid(Joi.ref("password"))
    .required()
    .messages({
      "any.only": "*Passwords must match",
      "string.empty": "*Confirm Password is required",
    }),
});

export const loginValidationSchema = Joi.object({
  username: Joi.string().trim().required().messages({
    "string.empty": "*Username is required",
  }),
  password: Joi.string().trim().required().messages({
    "string.empty": "*Password is required",
  }),
});

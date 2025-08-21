import * as Yup from "yup";

export const registerValidationSchema = Yup.object().shape({
  username: Yup.string().trim()
    .min(3, "*Username must be atleast 3 characters")
    .max(30, "*Username must be less than 30 characters")
    .required("*Username is required"),
  email: Yup.string().trim()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "*Invalid Email")
    .required("*Email is required"),
  phone_no: Yup.string().trim()
    .matches(/^[6-9]\d{9}$/, "*Invalid Phone Number")
    .required("*Phone Number is required"),
  password: Yup.string().trim()
    .required("*Password is required")
    .min(6, "*Minimum 6 characters required")
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).*$/,
      "*Password must contain atleast 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character; example: John@123"
    ),
  confirmPassword: Yup.string().trim()
    .required("*Confirm Password is required")
    .test("passwords-match", "*Passwords must match", function (value) {
      return value === this.parent.password;
    }),
});

export const loginValidationSchema = Yup.object({
  username: Yup.string().trim().required("*Username is Required!"),
  password: Yup.string().trim().required("*Password is Required!"),
});

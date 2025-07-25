import * as Yup from "yup";

export const registerValidationSchema = Yup.object().shape({
  fname: Yup.string().required("First name is required"),
  lname: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone_no: Yup.string().required("Phone number is required"),
  gender: Yup.string().required("Gender is required"),
  address: Yup.string(),
  profile: Yup.mixed<File>().nullable().notRequired(),
});

export const loginValidationSchema = Yup.object({
  email: Yup.string().required("*Email is Required!"),
  password: Yup.string().required("*Password is Required!"),
});

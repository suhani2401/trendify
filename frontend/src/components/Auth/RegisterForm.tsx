import { useForm } from "react-hook-form";
import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { UserDetails } from "@/interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerValidationSchema } from "@/validationSchema";
import { registerUser } from "@/api/auth.api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";

const RegisterForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserDetails>({
    defaultValues: {
      username: "",
      email: "",
      phone_no: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
    resolver: yupResolver(registerValidationSchema),
  });

  const onSubmit = async (value: UserDetails) => {
    try {
      await registerUser(value);
      toast.success("User Registered SuccessFully");
      navigate(ROUTES.LOGIN.path);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputBox
        label="Username"
        type="text"
        name="username"
        id="username"
        placeholder="John_123"
        register={register("username")}
        error={errors.username}
      />
      <InputBox
        label="Email"
        type="text"
        name="email"
        id="email"
        placeholder="john.doe@example.com"
        register={register("email")}
        error={errors.email}
      />
      <InputBox
        label="Phone Number"
        type="text"
        name="phone_no"
        id="phone_no"
        placeholder="+(321) 345 434"
        register={register("phone_no")}
        error={errors.phone_no}
      />
      <InputBox
        label="Password"
        type="password"
        name="password"
        id="password"
        placeholder="Jhon@123"
        register={register("password")}
        error={errors.password}
      />
      <InputBox
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        id="confirmPassword"
        placeholder="Jhon@123"
        register={register("confirmPassword")}
        error={errors.confirmPassword}
      />
      <Button
        type="submit"
        value="Register"
        styles="w-full bg-black py-2 mt-5 rounded-lg hover:bg-gray-900 transition"
      />
    </form>
  );
};

export default RegisterForm;

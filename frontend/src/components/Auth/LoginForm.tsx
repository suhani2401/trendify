import { useForm } from "react-hook-form";
import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { LoginDetails } from "@/interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginValidationSchema } from "@/validationSchema";
import { loginUser } from "@/api/auth.api";
import { toast } from "react-toastify";
import { dispatchAddLoginDetails } from "@/redux/dispatch/user.dispatch";
import { NavLink, useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";

const LoginForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDetails>({
    defaultValues: { username: "", password: "" },
    mode: "onTouched",
    resolver: yupResolver(loginValidationSchema),
  });

  const onSubmit = async (value: LoginDetails) => {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const newUser = await loginUser({ ...value, timezone });
      console.log(newUser);
      toast.success("User LoggedIn SuccessFully");
      if (newUser.data.user.profile === null) {
        newUser.data.user.profile = "https://res.cloudinary.com/dafro9byb/image/upload/v1753800126/default_aclgor.jpg"
      }
      dispatchAddLoginDetails(newUser.data.user);
      navigate(ROUTES.FEED.path);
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
        placeholder="John Doe"
        register={register("username")}
        error={errors.username}
      />
      <InputBox
        label="Password"
        type="password"
        name="password"
        id="password"
        placeholder="John@123"
        register={register("password")}
        error={errors.password}
      />
      <p className="text-dark text-end mt-2 cursor-pointer">Forgot Password?</p>
      <Button
        type="submit"
        value="Login"
        styles="w-full bg-black py-2 mt-5 rounded-lg hover:bg-gray-900 transition"
      />
      <p className="text-center mt-2">
        Don't have an account?
        <NavLink to={ROUTES.REGISTER.path} className="underline text-blue-600">
          Signup
        </NavLink>
      </p>
    </form>
  );
};

export default LoginForm;

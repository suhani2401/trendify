import { useForm } from "react-hook-form";
import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { UserDetails } from "@/interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerValidationSchema } from "@/validationSchema";
import { registerUser } from "@/api/auth.api";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import { useState } from "react";

const RegisterForm = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const currentStepField: Array<keyof Partial<UserDetails>> =
    step == 1
      ? ["username"]
      : step == 2
      ? ["email", "phone_no"]
      : ["password", "confirmPassword"];

  const {
    register,
    trigger,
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
    const newUser = await registerUser(value);
    if (newUser.status !== 200) toast.warning(newUser.message);
    if (newUser.status === 200) {
      toast.success("User Registered SuccessFully");
      navigate(ROUTES.LOGIN.path);
    }
    
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      {step == 1 && (
        <InputBox
          label="Username"
          type="text"
          name="username"
          id="username"
          placeholder="John_123"
          register={register("username")}
          error={errors.username}
        />
      )}
      {step == 2 && (
        <>
          {" "}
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
        </>
      )}
      {step == 3 && (
        <>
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
        </>
      )}
      <div className="flex justify-between items-center">
        {step > 1 && (
          <Button
            type="button"
            value="Back"
            styles="bg-black py-2 px-5 rounded-lg hover:bg-gray-900 transition"
            onclick={
              step <= 3
                ? () => {
                    setStep(step - 1);
                  }
                : () => {}
            }
          />
        )}
        <Button
          type={step === 3 ? "submit" : "button"}
          value={step === 3 ? "Register" : "Next"}
          styles={
            (step == 1 ? "w-full" : "") +
            " bg-black py-2 px-5 rounded-lg hover:bg-gray-900 transition"
          }
          onclick={
            step < 3
              ? async () => {
                  const valid = await trigger(currentStepField);
                  if (valid) setStep(step + 1);
                }
              : undefined
          }
        />
      </div>
      <p className="text-center mt-2">
        Already have an account?
        <NavLink to={ROUTES.LOGIN.path} className="underline text-blue-600">
          Signup
        </NavLink>
      </p>
    </form>
  );
};

export default RegisterForm;

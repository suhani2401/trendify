import type { UseFormRegister } from "react-hook-form";
import type React from "react";
import type { LoginDetails, UserDetails } from "../interfaces";

interface InputBoxDetails {
  label: string;
  id: string;
  type: string;
  value?: string;
  name: string;
  placeholder?: string;
  register?:
    | ReturnType<UseFormRegister<UserDetails>>
    | ReturnType<UseFormRegister<LoginDetails>>;
  error?: { message?: string };
  styles?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputBox = (props: InputBoxDetails) => {
  return (
    <div className="flex flex-col text-black/70">
      <label htmlFor={props.id} className="mt-3">
        {props.label}
      </label>
      <input
        {...props.register}
        type={props.type}
        name={props.name}
        id={props.id}
        placeholder={props.placeholder}
        onChange={props.onChange}
        className={
          props.type !== "file"
            ? "outline outline-black/20 rounded-md mt-2 py-2 px-2.5 bg-white " +
              props.styles
            : "file:border file:border-black/20 file:rounded-md file:mr-5 file:py-1 file:px-2.5 file:bg-black/10"
        }
      />
      {props.error && (
        <span className="text-red-400">{props.error.message}</span>
      )}
    </div>
  );
};

export default InputBox;

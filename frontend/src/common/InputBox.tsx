import type { UseFormRegister } from "react-hook-form";
import type React from "react";
import type {
  CreatePostDetails,
  CreateStoryDetails,
  LoginDetails,
  UserDetails,
} from "@/interfaces";
import type { ReactNode, Ref } from "react";

interface InputBoxDetails {
  label?: string | ReactNode;
  id: string;
  type: string;
  min?: string;
  value?: string;
  ref?: Ref<HTMLInputElement>;
  name: string;
  placeholder?: string;
  register?: ReturnType<
    UseFormRegister<
      | UserDetails
      | LoginDetails
      | CreatePostDetails
      | { comment_text: string }
      | CreateStoryDetails
      | { message: string }
    >
  >;
  error?: { message?: string };
  styles?: string;
  accept?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputBox = (props: InputBoxDetails) => {
  return (
    <div className="flex flex-col text-black/70">
      <label
        htmlFor={props.id}
        className={props.type === "file" ? "mt-3 cursor-pointer" : "mt-3"}
      >
        {props.label}
      </label>
      <input
        {...props.register}
        type={props.type}
        name={props.name}
        id={props.id}
        min={props.min}
        multiple={props.type === "file" && true}
        placeholder={props.placeholder}
        onChange={props.onChange}
        accept={props.accept}
        ref={props.ref}
        className={
          props.type !== "file"
            ? "outline outline-black/20 rounded-md py-1 px-2.5 bg-white " +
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

import type { ReactNode } from "react";

interface ButtonProperties {
  value: string | ReactNode;
  onclick?: () => void;
  styles?: string;
  type?: "submit" | "reset" | "button" | undefined;
}

const Button = (props: ButtonProperties) => {
  return (
    <button
      type={props.type}
      onClick={props.onclick}
      className={
        "font-500 font-inherit cursor-pointer text-white " + props.styles
      }
    >
      {props.value}
    </button>
  );
};

export default Button;

import type { FC } from "react";

import { useGetClassName } from "../../../hooks/useGetClassName";

import styles from "./Button.module.scss";

export type ButtonProps = {
  type?: "submit" | "reset" | "button" | undefined;
  isPrimary?: boolean;
  content: string;
  classBtnWidth?: "small" | "large";
  disabled?: boolean;
  onClick?: () => void;
};

export const Button: FC<ButtonProps> = ({
  type = "submit",
  isPrimary = true,
  content,
  classBtnWidth = "small",
  disabled = false,
  onClick = () => {},
}) => {
  const getClassName = useGetClassName(styles);

  return (
    <button
      type={type}
      className={`${isPrimary ? getClassName("primary__btn") : getClassName("secondary_btn")} ${styles[classBtnWidth]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
};

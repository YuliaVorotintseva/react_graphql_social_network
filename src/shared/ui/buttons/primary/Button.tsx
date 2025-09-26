import type { FC, ComponentProps } from "react";

import svgLoading from "../../../images/loading.svg";

import styles from "./Button.module.scss";

export type Variant = "primary" | "secondary";

export interface ButtonProps extends ComponentProps<"button"> {
  content: string;
  isLoading?: boolean;
  variant?: Variant;
  classBtnWidth?: "small" | "large";
}

export const Button: FC<ButtonProps> = ({
  type = "submit",
  variant = "primary",
  content,
  isLoading,
  classBtnWidth = "small",
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={styles[`${variant}__btn`] + " " + styles[classBtnWidth]}
    disabled={disabled}
    onClick={onClick}
  >
    {isLoading ? <img src={svgLoading} alt="loading" /> : content}
  </button>
);

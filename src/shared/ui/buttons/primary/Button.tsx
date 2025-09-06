import type { FC, ComponentProps } from "react";

import styles from "./Button.module.scss";

export interface ButtonProps extends ComponentProps<"button"> {
  isPrimary?: boolean;
  content: string;
  classBtnWidth?: "small" | "large";
}

export const Button: FC<ButtonProps> = ({
  type = "submit",
  isPrimary = true,
  content,
  classBtnWidth = "small",
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={`${isPrimary ? styles.primary__btn : styles.secondary_btn} ${styles[classBtnWidth]}`}
    disabled={disabled}
    onClick={onClick}
  >
    {content}
  </button>
);

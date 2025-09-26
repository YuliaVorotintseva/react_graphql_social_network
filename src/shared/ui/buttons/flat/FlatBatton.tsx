import type { ComponentProps, FC } from "react";

import styles from "./FlatButton.module.scss";

export interface FlatButtonProps extends ComponentProps<"button"> {
  content: string;
}

export const FlatButton: FC<FlatButtonProps> = ({
  type = "submit",
  content,
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={styles.flat__btn}
    disabled={disabled}
    onClick={onClick}
  >
    {content}
  </button>
);
